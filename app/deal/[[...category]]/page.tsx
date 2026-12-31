import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AreaFilter } from "@/components/property/AreaFilter";
import { DealPropertyList } from "@/components/property/DealPropertyList";
import { PropertyBreadcrumbs } from "@/components/property/PropertyBreadcrumbs";
import { getPropertiesByCategoryKey } from "@/lib/properties";
import {
  addressAreaLabel,
  DEAL_HUB,
  getCategoryBreadcrumbs,
  getDealHubCategories,
  parseAddressArea,
  resolveCategory,
  type CategoryDefinition,
} from "@/lib/property-routes";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ category?: string[] }>;
  searchParams: Promise<{ area?: string | string[] }>;
};

export function generateStaticParams() {
  return [
    {},
    { category: ["land"] },
    { category: ["house-mansion"] },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const definition = resolveCategory("deal", category);

  if (!definition) {
    if (!category?.length) {
      return pageMetadata({
        title: "上越市の売買物件",
        description:
          "上越市の売買物件。土地、戸建・マンションなどの情報をご案内します。",
        path: "/deal",
      });
    }
    return {
      title: "売買物件",
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: `上越市の${definition.title}売買`,
    description: definition.description
      ? `${definition.description}。上越市の売買物件一覧です。`
      : `${definition.title}の売買物件一覧です。`,
    path: definition.href,
  });
}

function DealHub() {
  const categories = getDealHubCategories();

  return (
    <>
      <p className="mt-4 text-sm leading-7 text-stone-700 sm:text-base sm:leading-8">
        {DEAL_HUB.intro}
      </p>
      <p className="mt-2 text-sm text-stone-500">{DEAL_HUB.note}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.key}
            href={category.href}
            className="group flex min-h-[140px] flex-col justify-between rounded-xl border border-stone-200 bg-stone-50 p-6 transition-colors hover:border-sky-300 hover:bg-sky-50/50"
          >
            <div>
              <p className="text-lg font-semibold text-stone-900 group-hover:text-sky-900">
                {category.hubLabel}
              </p>
              {category.description ? (
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {category.description}
                </p>
              ) : null}
            </div>
            <span className="mt-4 text-sm font-medium text-sky-900">
              物件一覧を見る →
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}

async function DealCategoryResults({
  definition,
  searchParams,
}: {
  definition: CategoryDefinition;
  searchParams: PageProps["searchParams"];
}) {
  const area = parseAddressArea((await searchParams).area);
  const properties = (await getPropertiesByCategoryKey(definition.key)).filter(
    (property) => !area || property.addressArea === addressAreaLabel(area),
  );

  return (
    <>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {definition.title}
          </h1>
          {definition.description ? (
            <p className="mt-3 text-stone-600">{definition.description}</p>
          ) : null}
        </div>
        <AreaFilter pathname={definition.href} value={area ?? "all"} />
      </div>
      <DealPropertyList
        properties={properties}
        kind={definition.deal?.kind ?? "house-mansion"}
      />
    </>
  );
}

export default async function DealPage({ params, searchParams }: PageProps) {
  const { category } = await params;

  if (!category?.length) {
    return (
      <main className="flex flex-1 flex-col bg-white text-stone-900">
        <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
          <p className="text-sm font-medium tracking-wide text-sky-900">
            太陽不動産株式会社
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {DEAL_HUB.title}
          </h1>
          <DealHub />
        </div>
      </main>
    );
  }

  const definition = resolveCategory("deal", category);

  if (!definition) {
    notFound();
  }

  const breadcrumbs = getCategoryBreadcrumbs(definition);

  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
        <PropertyBreadcrumbs items={breadcrumbs} />
        <Suspense fallback={<p className="mt-4 text-sm text-stone-500">読み込み中</p>}>
          <DealCategoryResults definition={definition} searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
