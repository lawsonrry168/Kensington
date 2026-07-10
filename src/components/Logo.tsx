import Image from "next/image";
import type { Locale } from "@/lib/i18n";

type LogoProps = {
  variant?: "full" | "mark" | "wordmark" | "stacked" | "editorial";
  inverted?: boolean;
  className?: string;
  locale?: Locale;
  size?: "default" | "hero";
};

/** C5 generated seal — high-res PNG (not SVG text approximation) */
function SealMark({
  sizeClass,
  title,
  labelled,
}: {
  sizeClass: string;
  title: string;
  labelled: boolean;
}) {
  return (
    <span className={`relative inline-block shrink-0 ${sizeClass}`}>
      <Image
        src="/logos/c5/seal-transparent.png"
        alt={labelled ? title : ""}
        fill
        sizes="(min-width: 768px) 120px, 96px"
        className="object-contain"
        priority={labelled}
        aria-hidden={labelled ? undefined : true}
      />
    </span>
  );
}

function DiamondRule({ wide = false }: { wide?: boolean }) {
  const brass = "#A68A4B";
  return (
    <span
      className={`flex items-center gap-2 ${wide ? "w-full max-w-[14rem]" : "w-full max-w-[8.5rem]"}`}
      aria-hidden
    >
      <span className="h-px flex-1" style={{ backgroundColor: brass }} />
      <span
        className={`inline-block rotate-45 shrink-0 ${wide ? "h-1.5 w-1.5" : "h-1 w-1"}`}
        style={{ backgroundColor: brass }}
      />
      <span className="h-px flex-1" style={{ backgroundColor: brass }} />
    </span>
  );
}

/** C5 Responsive Trio — generated seal + editorial wordmark */
export function Logo({
  variant = "full",
  inverted = false,
  className = "",
  locale = "en",
  size = "default",
}: LogoProps) {
  const ink = inverted ? "#F7F5F0" : "#0E1A24";
  const muted = inverted ? "rgba(247,245,240,0.72)" : "#5C6670";
  const title = locale === "zh" ? "勤盛大律師事務所" : "Kensington Chambers";
  const isHero = size === "hero";

  const mark = (
    <SealMark
      title={title}
      labelled={variant === "mark"}
      sizeClass={
        variant === "mark"
          ? isHero
            ? "h-24 w-24 md:h-32 md:w-32"
            : "h-9 w-9 sm:h-10 sm:w-10"
          : isHero
            ? "h-24 w-24 md:h-32 md:w-32"
            : "h-10 w-10"
      }
    />
  );

  const localeWord =
    locale === "zh" ? (
      <span className="flex flex-col items-start leading-none">
        <span className="font-serif-tc text-lg tracking-[0.22em]" style={{ color: ink }}>
          勤盛
        </span>
        <span className="mt-1 font-serif-tc text-[0.7rem] tracking-wider" style={{ color: muted }}>
          大律師事務所
        </span>
      </span>
    ) : (
      <span className="flex flex-col items-start leading-none">
        <span
          className="font-display text-[0.95rem] font-medium tracking-[0.28em] uppercase"
          style={{ color: ink }}
        >
          Kensington
        </span>
        <span
          className="mt-1 font-display text-[0.65rem] font-medium tracking-[0.35em] uppercase"
          style={{ color: muted }}
        >
          Chambers
        </span>
      </span>
    );

  const stacked = (
    <span
      className={`inline-flex flex-col items-center text-center ${isHero ? "gap-5 md:gap-6" : "gap-3"}`}
    >
      <SealMark
        title={title}
        labelled={false}
        sizeClass={isHero ? "h-24 w-24 md:h-[7.5rem] md:w-[7.5rem]" : "h-14 w-14"}
      />
      <span className="flex flex-col items-center leading-none">
        <span
          className={`font-display font-medium uppercase ${
            isHero
              ? "text-xl tracking-[0.36em] md:text-2xl md:tracking-[0.4em]"
              : "text-sm tracking-[0.32em]"
          }`}
          style={{ color: ink }}
        >
          Kensington
        </span>
        <span
          className={`font-display font-medium uppercase ${
            isHero
              ? "mt-2 text-sm tracking-[0.42em] md:mt-2.5 md:text-base md:tracking-[0.46em]"
              : "mt-1.5 text-[0.65rem] tracking-[0.38em]"
          }`}
          style={{ color: muted }}
        >
          Chambers
        </span>
      </span>
      <DiamondRule wide={isHero} />
      <span
        className={`font-serif-tc ${
          isHero ? "text-2xl tracking-[0.4em] md:text-3xl md:tracking-[0.45em]" : "text-base tracking-[0.35em]"
        }`}
        style={{ color: ink }}
      >
        勤盛
      </span>
    </span>
  );

  /** Asymmetric hero lockup — seal left, type right; breaks centered AI stack */
  const editorial = (
    <span className="inline-flex items-start gap-6 md:gap-8">
      <SealMark
        title={title}
        labelled={false}
        sizeClass={isHero ? "h-[4.5rem] w-[4.5rem] md:h-24 md:w-24" : "h-14 w-14"}
      />
      <span className="flex flex-col items-start pt-1 leading-none md:pt-2">
        {locale === "zh" ? (
          <>
            <span
              className={`font-serif-tc ${
                isHero ? "text-4xl tracking-[0.28em] md:text-5xl md:tracking-[0.32em]" : "text-2xl tracking-[0.25em]"
              }`}
              style={{ color: ink }}
            >
              勤盛
            </span>
            <span
              className={`mt-3 font-display font-medium uppercase ${
                isHero ? "text-sm tracking-[0.32em] md:text-base md:tracking-[0.36em]" : "text-xs tracking-[0.28em]"
              }`}
              style={{ color: muted }}
            >
              Kensington Chambers
            </span>
            <span className="rule-grow mt-5 block h-px w-24 md:w-32" style={{ backgroundColor: "#A68A4B" }} />
          </>
        ) : (
          <>
            <span
              className={`font-display font-medium uppercase ${
                isHero
                  ? "text-3xl tracking-[0.22em] md:text-4xl md:tracking-[0.26em]"
                  : "text-xl tracking-[0.2em]"
              }`}
              style={{ color: ink }}
            >
              Kensington
            </span>
            <span
              className={`mt-2 font-display font-medium uppercase ${
                isHero ? "text-base tracking-[0.36em] md:text-lg md:tracking-[0.4em]" : "text-sm tracking-[0.3em]"
              }`}
              style={{ color: muted }}
            >
              Chambers
            </span>
            <span className="rule-grow mt-5 block h-px w-24 md:w-32" style={{ backgroundColor: "#A68A4B" }} />
            <span
              className={`mt-4 font-serif-tc ${
                isHero ? "text-xl tracking-[0.35em] md:text-2xl" : "text-base tracking-[0.3em]"
              }`}
              style={{ color: ink }}
            >
              勤盛
            </span>
          </>
        )}
      </span>
    </span>
  );

  if (variant === "mark") return <span className={className}>{mark}</span>;
  if (variant === "wordmark") return <span className={className}>{localeWord}</span>;
  if (variant === "stacked") return <span className={className}>{stacked}</span>;
  if (variant === "editorial") return <span className={className}>{editorial}</span>;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {mark}
      {localeWord}
    </span>
  );
}
