/**
 * 店舗からのお知らせ。microCMS の `infos` だけを表示する。
 */
import { cacheLife, cacheTag } from "next/cache";
import {
  getMicroCMSClient,
  isMicroCMSConfigured,
  MicroCMSFetchError,
} from "@/lib/microcms";

export type InfoPostImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type InfoPost = {
  slug: string;
  title: string;
  body: string;
  /** ISO 8601（登録日時） */
  publishedAt: string;
  category?: string;
  image?: InfoPostImage;
};

type MicroCMSCategory = {
  id: string;
  name: string;
};

type MicroCMSInfo = {
  id: string;
  publishedAt: string;
  title: string;
  content: string;
  slug?: string;
  category?: MicroCMSCategory | null;
};

function sortByPublishedAt(posts: InfoPost[]): InfoPost[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

function mapCmsInfo(item: MicroCMSInfo): InfoPost | null {
  const slug = item.slug?.trim();
  if (!slug) {
    return null;
  }

  return {
    slug,
    title: item.title,
    body: item.content,
    publishedAt: item.publishedAt,
    category: item.category?.name,
  };
}

async function fetchCmsInfoPosts(): Promise<InfoPost[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("infos");

  const client = getMicroCMSClient();
  if (!client) {
    return [];
  }

  try {
    const data = await client.getList<MicroCMSInfo>({
      endpoint: "infos",
      queries: {
        limit: 100,
        orders: "-publishedAt",
        fields: ["id", "title", "content", "slug", "category", "publishedAt"],
      },
    });

    return sortByPublishedAt(
      data.contents
        .map(mapCmsInfo)
        .filter((post): post is InfoPost => post !== null),
    );
  } catch (cause) {
    throw new MicroCMSFetchError("お知らせの取得に失敗しました。", { cause });
  }
}

export async function getInfoPosts(): Promise<InfoPost[]> {
  if (!isMicroCMSConfigured()) {
    return [];
  }

  return fetchCmsInfoPosts();
}

export async function getInfoPostBySlug(
  slug: string,
): Promise<InfoPost | undefined> {
  const posts = await getInfoPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getInfoPostSlugs(): Promise<string[]> {
  const posts = await getInfoPosts();
  return posts.map((post) => post.slug);
}

export function formatInfoPublishedAt(iso: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Tokyo",
  }).format(new Date(iso));
}

export function getInfoPreviewText(post: InfoPost, maxLength = 80): string {
  const plain = post.body
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) {
    return plain;
  }

  return `${plain.slice(0, maxLength)}…`;
}
