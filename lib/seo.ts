import type { Metadata } from "next";

const siteName = "太陽不動産株式会社";

/**
 * 公開 URL が決まるまでは SITE_URL を空のままにする。
 * 未設定時は Vercel のホスト、それも無ければローカル開発用の基点を使う。
 */
export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (path === "/") {
    return base;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      locale: "ja_JP",
      siteName,
      type: "website",
    },
  };
}

export function propertyDescription(property: {
  name: string;
  address?: string;
  layout?: string;
  rentFee?: string;
  price?: string;
}): string {
  const parts = [
    property.name,
    property.address,
    property.layout,
    property.rentFee ? `賃料 ${property.rentFee}` : undefined,
    property.price ? `価格 ${property.price}` : undefined,
  ].filter((part): part is string => Boolean(part?.trim()));

  return `${parts.join("。")}。上越市の不動産、太陽不動産株式会社。`;
}
