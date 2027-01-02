/** Cache Components では generateStaticParams が空配列だとビルドが失敗する。 */
export const STATIC_PARAM_PLACEHOLDER = "__placeholder__";

export function staticParamsFromSlugs(slugs: string[]): { slug: string }[] {
  if (slugs.length === 0) {
    return [{ slug: STATIC_PARAM_PLACEHOLDER }];
  }

  return slugs.map((slug) => ({ slug }));
}

export function isStaticParamPlaceholder(slug: string): boolean {
  return slug === STATIC_PARAM_PLACEHOLDER;
}
