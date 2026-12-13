/** 賃貸・売買共通。microCMS の `address_area` の選択肢と揃える。 */
export const ADDRESS_AREAS = [
  { value: "takada", label: "高田" },
  { value: "naoetsu", label: "直江津" },
  { value: "kasugayama", label: "春日山" },
  { value: "other", label: "その他" },
] as const;

export type AddressArea = (typeof ADDRESS_AREAS)[number]["value"];

export function parseAddressArea(
  value: string | string[] | undefined,
): AddressArea | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return undefined;
  }
  return ADDRESS_AREAS.find(
    (area) => area.value === raw || area.label === raw,
  )?.value;
}

export function addressAreaLabel(value: AddressArea): string {
  const area = ADDRESS_AREAS.find((item) => item.value === value);
  return area?.label ?? value;
}

export function hrefWithAddressArea(
  href: string,
  area: AddressArea | undefined,
): string {
  if (!area) {
    return href;
  }
  return `${href}?area=${area}`;
}
