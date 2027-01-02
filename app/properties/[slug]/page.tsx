import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyBreadcrumbs } from "@/components/property/PropertyBreadcrumbs";
import { PropertyImageCarousel } from "@/app/properties/[slug]/_components/PropertyImageCarousel";
import { PropertyListBackButton } from "@/app/properties/[slug]/_components/PropertyListBackButton";
import { buildPropertyInquiryHref } from "@/lib/contact";
import {
  getDetailFields,
  getPropertyBySlug,
  getPropertySlugs,
} from "@/lib/properties";
import {
  getAllCategoryDefinitions,
  getCategoryBreadcrumbs,
} from "@/lib/property-routes";
import { absoluteUrl, pageMetadata, propertyDescription } from "@/lib/seo";
import {
  isStaticParamPlaceholder,
  staticParamsFromSlugs,
} from "@/lib/static-params";
import { JsonLd } from "@/components/site/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getCategoryForProperty(categoryKey: string) {
  return getAllCategoryDefinitions().find((c) => c.key === categoryKey);
}

export async function generateStaticParams() {
  const slugs = await getPropertySlugs();
  return staticParamsFromSlugs(slugs);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isStaticParamPlaceholder(slug)) {
    return {
      title: "物件が見つかりません",
      robots: { index: false, follow: false },
    };
  }

  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "物件が見つかりません",
      robots: { index: false, follow: false },
    };
  }

  const metadata = pageMetadata({
    title: property.name,
    description: propertyDescription(property),
    path: `/properties/${property.slug}`,
  });
  const image = property.thumbnail ?? property.images[0];

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (isStaticParamPlaceholder(slug)) {
    notFound();
  }

  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const category = getCategoryForProperty(property.categoryKey);
  if (!category) {
    notFound();
  }

  const detailFields = getDetailFields(property);
  const images = property.images.length
    ? property.images
    : property.thumbnail
      ? [property.thumbnail]
      : [];

  const breadcrumbs = [
    ...getCategoryBreadcrumbs(category),
    { label: property.name, href: `/properties/${property.slug}` },
  ];

  const listingImage = property.thumbnail ?? property.images[0];

  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name: property.name,
          description: propertyDescription(property),
          url: absoluteUrl(`/properties/${property.slug}`),
          image: listingImage?.src,
          address: property.address
            ? {
                "@type": "PostalAddress",
                streetAddress: property.address,
                addressCountry: "JP",
              }
            : undefined,
        }}
      />
      <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        <PropertyBreadcrumbs items={breadcrumbs} />

        <header className="mt-4 border-b border-stone-200 pb-6">
          <p className="text-sm font-medium text-sky-900">
            {category.transactionType === "deal" ? "売買物件" : "賃貸物件"}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {property.name}
          </h1>
          {property.price ? (
            <p className="mt-2 text-lg text-stone-700">{property.price}</p>
          ) : null}
        </header>

        {images.length > 0 ? <PropertyImageCarousel images={images} /> : null}

        <dl className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
          {detailFields.map((field) => (
            <div
              key={field.label}
              className="grid gap-1 py-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 sm:py-3"
            >
              <dt className="text-sm font-medium text-stone-500">{field.label}</dt>
              <dd
                className={`text-base leading-7 ${field.preWrap ? "whitespace-pre-wrap" : ""}`}
              >
                {field.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <PropertyListBackButton href={category.href} label={category.title} />
          <Link
            href={buildPropertyInquiryHref(property.name)}
            className="inline-flex items-center justify-center rounded-lg bg-sky-900 px-5 py-3 text-sm font-medium text-white hover:bg-sky-950"
          >
            この物件を問い合わせる
          </Link>
        </div>
      </article>
    </main>
  );
}
