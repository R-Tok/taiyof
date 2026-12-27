"use client";

import { useRouter } from "next/navigation";

type PropertyListBackButtonProps = {
  href: string;
  label: string;
};

export function PropertyListBackButton({ href, label }: PropertyListBackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
          return;
        }
        router.push(href);
      }}
      className="inline-flex items-center justify-center rounded-lg border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800 hover:bg-stone-50"
    >
      {label}一覧へ戻る
    </button>
  );
}
