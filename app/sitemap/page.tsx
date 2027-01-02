import type { ReactNode } from "react";
import Link from "next/link";
import { getInfoPosts } from "@/lib/info-posts";
import { getDealProperties, getRentProperties } from "@/lib/properties";
import { getAllCategoryDefinitions } from "@/lib/property-routes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "サイトマップ",
  description: "太陽不動産株式会社の公式サイトのページ一覧です。",
  path: "/sitemap",
});

const staticPages = [
  { href: "/", label: "トップ" },
  { href: "/rent", label: "賃貸物件" },
  { href: "/deal", label: "売買物件" },
  { href: "/infos", label: "店舗からのお知らせ" },
  { href: "/company", label: "会社概要" },
  { href: "/contact", label: "お問い合わせ" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
  { href: "/terms", label: "利用規約" },
];

export default async function SitemapPage() {
  const [rentProperties, dealProperties, posts] = await Promise.all([
    getRentProperties(),
    getDealProperties(),
    getInfoPosts(),
  ]);
  const categories = getAllCategoryDefinitions();

  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-sm font-medium tracking-wide text-sky-900">
          太陽不動産株式会社
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          サイトマップ
        </h1>
        <p className="mt-3 text-base leading-7 text-stone-600">
          主要なページへのリンク一覧です。
        </p>

        <SitemapSection title="サイト">
          {staticPages.map((page) => (
            <SitemapLink key={page.href} href={page.href} label={page.label} />
          ))}
        </SitemapSection>

        <SitemapSection title="物件カテゴリ">
          {categories.map((category) => (
            <SitemapLink
              key={category.key}
              href={category.href}
              label={
                category.transactionType === "rent"
                  ? `賃貸 ${category.title}`
                  : `売買 ${category.title}`
              }
            />
          ))}
        </SitemapSection>

        <SitemapSection title="賃貸物件">
          {rentProperties.length === 0 ? (
            <li className="py-2 text-stone-500">掲載中の賃貸物件はありません。</li>
          ) : (
            rentProperties.map((property) => (
              <SitemapLink
                key={property.slug}
                href={`/properties/${property.slug}`}
                label={property.name}
              />
            ))
          )}
        </SitemapSection>

        <SitemapSection title="売買物件">
          {dealProperties.length === 0 ? (
            <li className="py-2 text-stone-500">掲載中の売買物件はありません。</li>
          ) : (
            dealProperties.map((property) => (
              <SitemapLink
                key={property.slug}
                href={`/properties/${property.slug}`}
                label={property.name}
              />
            ))
          )}
        </SitemapSection>

        <SitemapSection title="お知らせ">
          {posts.length === 0 ? (
            <li className="py-2 text-stone-500">現在、お知らせはありません。</li>
          ) : (
            posts.map((post) => (
              <SitemapLink
                key={post.slug}
                href={`/infos/${post.slug}`}
                label={post.title}
              />
            ))
          )}
        </SitemapSection>
      </div>
    </main>
  );
}

function SitemapSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <ul className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
        {children}
      </ul>
    </section>
  );
}

function SitemapLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="block py-3 text-sky-900 underline decoration-sky-200 underline-offset-4 hover:decoration-sky-900"
      >
        {label}
      </Link>
    </li>
  );
}
