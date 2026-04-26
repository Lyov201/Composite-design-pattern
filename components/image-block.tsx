"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactElement } from "react";

type ImageBlockProps = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  description: string;
};

export function ImageBlock({
  src,
  alt,
  title,
  subtitle,
  description
}: ImageBlockProps): ReactElement {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const buttonLabel = isVisible ? "Թաքցնել" : "Ցուցադրել";

  return (
    <article className="my-14">
      <div className="mx-auto max-w-4xl text-center">
        <h3 className="text-2xl font-semibold text-ink">{title}</h3>
        <p className="mt-2 text-lg font-medium text-slate-700">{subtitle}</p>
        <p className="mt-3 leading-8 text-slate-700">{description}</p>
      </div>

      <div className="mx-auto mt-6 flex max-w-5xl justify-center">
        <button
          type="button"
          onClick={() => setIsVisible((current) => !current)}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-accent2"
        >
          {buttonLabel}
        </button>
      </div>

      {isVisible ? (
        <div className="my-10 animate-fadeInUp">
          <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={src}
              alt={alt}
              width={1920}
              height={1080}
              className="h-auto w-full transition duration-500 hover:scale-105"
              priority
            />
          </div>
        </div>
      ) : null}
    </article>
  );
}
