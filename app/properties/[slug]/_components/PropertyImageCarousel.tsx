"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import type { PropertyImage } from "@/lib/properties";

type PropertyImageCarouselProps = {
  images: PropertyImage[];
};

function Chevron({ direction }: { direction: "prev" | "next" }) {
  const previous = direction === "prev";
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        d={previous ? "M14.5 6.5 9 12l5.5 5.5" : "M9.5 6.5 15 12l-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PropertyImageCarousel({ images }: PropertyImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const syncButtons = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    const snap = emblaApi.selectedScrollSnap();
    const group = emblaApi.internalEngine().slideRegistry[snap] ?? [0];
    setSelectedIndex((current) => (group.includes(current) ? current : (group[0] ?? 0)));
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const scrollToImage = useCallback(
    (index: number) => {
      if (!emblaApi) {
        return;
      }
      const registry = emblaApi.internalEngine().slideRegistry;
      const snapIndex = registry.findIndex((group) => group.includes(index));
      setSelectedIndex(index);
      emblaApi.scrollTo(snapIndex === -1 ? 0 : snapIndex);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    syncButtons();
    emblaApi.on("select", syncButtons);
    emblaApi.on("settle", syncButtons);
    emblaApi.on("reInit", syncButtons);
    const frame = requestAnimationFrame(() => emblaApi.reInit());
    return () => {
      cancelAnimationFrame(frame);
      emblaApi.off("select", syncButtons);
      emblaApi.off("settle", syncButtons);
      emblaApi.off("reInit", syncButtons);
    };
  }, [emblaApi, syncButtons]);

  return (
    <div className="mt-8">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {images.map((image, index) => (
            <div key={`${image.src}-${index}`} className="min-w-0 shrink-0 grow-0 pl-4">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="block overflow-hidden rounded-lg border border-stone-200 bg-stone-50"
                aria-label={`${image.alt}を拡大表示`}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  className="h-auto w-auto max-h-72 max-w-[min(100vw-3rem,36rem)] sm:max-h-[28rem]"
                  sizes="(max-width: 640px) 90vw, 576px"
                  onLoad={() => emblaApi?.reInit()}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 ? (
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="前の画像"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-stone-300 text-stone-600 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Chevron direction="prev" />
          </button>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-2">
            {images.map((image, index) => {
              const selected = index === selectedIndex;
              return (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  onClick={() => scrollToImage(index)}
                  aria-label={`${index + 1}枚目`}
                  aria-current={selected ? "true" : undefined}
                  className={`rounded-full border ${
                    selected
                      ? "size-3 border-2 border-stone-800"
                      : "size-2.5 border-stone-300"
                  }`}
                />
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="次の画像"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-stone-300 text-stone-600 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Chevron direction="next" />
          </button>
        </div>
      ) : null}

      <Lightbox
        open={lightboxIndex >= 0}
        index={Math.max(lightboxIndex, 0)}
        close={() => setLightboxIndex(-1)}
        slides={images.map((image) => ({
          src: image.src,
          alt: image.alt,
          width: image.width,
          height: image.height,
        }))}
        plugins={[Zoom]}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        zoom={{ maxZoomPixelRatio: 3 }}
        labels={{
          Previous: "前の画像",
          Next: "次の画像",
          Close: "閉じる",
          Lightbox: "拡大表示",
          "Photo gallery": "物件画像",
          "{index} of {total}": "{total}枚中{index}枚目",
          "Zoom in": "拡大",
          "Zoom out": "縮小",
        }}
      />
    </div>
  );
}
