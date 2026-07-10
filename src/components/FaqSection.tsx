type FaqItem = { question: string; answer: string };

export function FaqSection({
  title,
  items,
  locale = "en",
}: {
  title: string;
  items: FaqItem[];
  locale?: "en" | "zh";
}) {
  if (!items.length) return null;
  return (
    <section className="mt-16 border-t border-rule pt-14 md:mt-20 md:pt-16" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className={`text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}
      >
        {title}
      </h2>
      <dl className="mt-10 divide-y divide-rule border-y border-rule">
        {items.map((item) => (
          <div key={item.question} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8 md:py-8">
            <dt
              className={`md:col-span-5 text-lg leading-snug text-ink ${
                locale === "zh" ? "font-serif-tc" : "font-display"
              }`}
            >
              {item.question}
            </dt>
            <dd className="md:col-span-7 text-sm leading-relaxed text-muted md:text-base">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
