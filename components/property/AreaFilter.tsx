"use client";

import { useRouter } from "next/navigation";
import {
  ADDRESS_AREAS,
  hrefWithAddressArea,
  type AddressArea,
} from "@/lib/address-areas";

type AreaFilterProps = {
  pathname: string;
  value: AddressArea | "all";
};

export function AreaFilter({ pathname, value }: AreaFilterProps) {
  const router = useRouter();

  return (
    <label className="flex flex-col gap-1 text-sm text-stone-600">
      所在地エリア
      <select
        value={value}
        onChange={(event) => {
          const next = event.target.value;
          const href =
            next === "all"
              ? pathname
              : hrefWithAddressArea(pathname, next as AddressArea);
          router.push(href);
        }}
        className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900"
      >
        <option value="all">すべて</option>
        {ADDRESS_AREAS.map((area) => (
          <option key={area.value} value={area.value}>
            {area.label}
          </option>
        ))}
      </select>
    </label>
  );
}
