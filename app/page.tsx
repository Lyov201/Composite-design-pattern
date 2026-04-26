import { SectionNav } from "@/components/section-nav";
import { Section } from "@/components/section";
import { ImageBlock } from "@/components/image-block";
import { InteractiveComposite } from "@/components/interactive-composite";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { CodeBlock } from "@/components/code-block";
import { readCompositeMarkdown } from "@/lib/content";
import Image from "next/image";
import type { ReactElement } from "react";

type ImageItem = {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  description: string;
};

const imageItems: ImageItem[] = [
  {
    src: "/images/military.png",
    alt: "Military hierarchy as Composite tree",
    title: "Military 🪖",
    subtitle: "Army hierarchy",
    description:
      "Հրամանը ներքև է փոխանցվում recursive՝ division → brigade → unit։ Tree propagation։"
  },
  {
    src: "/images/filesystem.png",
    alt: "Folder and file as Composite",
    title: "File System 🗂️",
    subtitle: "Folder / file",
    description:
      "`Folder` — composite, `File` — leaf։ Նույն interface-ով (օր. չափ, render) ամբողջ ծառի վրա։"
  },
  {
    src: "/images/construction.png",
    alt: "Building parts as Composite",
    title: "Construction 🏗️",
    subtitle: "Building / floor",
    description:
      "Շենքը composite, տարրերը leaf։ `getCost()`-ը recursion-ով ամփոփում է ամբողջ կառուցվածքը։"
  }
];

const compositeTsExample = `interface Item {
  getSize(): number;
}

class File implements Item {
  constructor(private size: number) {}

  getSize(): number {
    return this.size;
  }
}

class Folder implements Item {
  private items: Item[] = [];

  add(item: Item) {
    this.items.push(item);
  }

  getSize(): number {
    return this.items.reduce((sum, item) => sum + item.getSize(), 0);
  }
}

// usage
const file1 = new File(10);
const file2 = new File(20);

const folder = new Folder();
folder.add(file1);
folder.add(file2);

console.log(folder.getSize()); // 30`;

type Group = { id: string; title: string; ids: string[] };

const sectionGroups: Group[] = [
  {
    id: "introduction",
    title: "Overview",
    ids: ["composite-pattern-ը-ինչ-է", "ինչ-խնդիրը-է-լուծում"]
  },
  {
    id: "concept",
    title: "Concept",
    ids: ["լուծման-գաղափարը", "երբ-է-պետք-օգտագործել", "քայլերը՝-ինչպես-կիրառել"]
  },
  {
    id: "structure",
    title: "Structure",
    ids: ["composite-ի-հիմնական-դերերը", "pseudocode-ի-իմաստը"]
  },
  {
    id: "components",
    title: "Patterns",
    ids: ["composite-ի-կապը-ուրիշ-pattern-ների-հետ", "ո՞ր-solid-principle-ն-է-այստեղ-խախտվում"]
  },
  {
    id: "examples",
    title: "Examples",
    ids: ["դաշտային-օրինակներ", "կենտրոնական-միտքը", "շատ-կարճ-ամփոփում"]
  }
];

function getSectionsByIds(
  ids: string[],
  sections: ReturnType<typeof readCompositeMarkdown>["sections"]
): ReturnType<typeof readCompositeMarkdown>["sections"] {
  return sections.filter((item) => ids.includes(item.id));
}

export default function HomePage(): ReactElement {
  const { title, sections } = readCompositeMarkdown();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <section className="animate-fadeInUp rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-soft p-8 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Pattern guide</p>
          <p className="text-sm text-slate-600">Levon Minasyan</p>
        </div>
        <h1 className="mt-3 text-3xl font-bold text-ink md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
          Composite pattern հայերենով՝ սահմանում, կառուցվածք, օրինակներ և TypeScript demo։
        </p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <SectionNav sections={sections} />

        <div className="space-y-6">
          {sectionGroups.map((group, groupIndex) => {
            const grouped = getSectionsByIds(group.ids, sections);
            if (grouped.length === 0) {
              return null;
            }

            return (
              <div key={group.id} className="space-y-6">
                <Section id={group.id} title={group.title} className="animate-fadeInUp">
                  <div className="space-y-8" style={{ animationDelay: `${groupIndex * 50}ms` }}>
                    {grouped.map((item) => (
                      <article key={item.id} id={item.id}>
                        <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                        <div className="mt-3">
                          <MarkdownRenderer content={item.body} />
                        </div>
                      </article>
                    ))}

                  {group.id === "introduction" ? (
                    <article className="my-6">
                      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl shadow-lg">
                        <Image
                          src="/images/composite-shipping-order.png"
                          alt="Composite order tree"
                          width={1200}
                          height={1200}
                          priority
                          className="h-auto w-full transition duration-500 hover:scale-105"
                        />
                      </div>
                    </article>
                  ) : null}
                  </div>
                </Section>

                {group.id === "introduction" ? (
                  <Section
                    id="visual-examples"
                    title="Վիզուալ օրինակներ"
                    subtitle="Leaf, composite և behavior-ի փոխանցում ծառով։"
                    className="mt-10"
                  >
                    {imageItems.map((item) => (
                      <ImageBlock
                        key={item.title}
                        src={item.src}
                        alt={item.alt}
                        title={item.title}
                        subtitle={item.subtitle}
                        description={item.description}
                      />
                    ))}
                  </Section>
                ) : null}
              </div>
            );
          })}

          {sections
            .filter((item) => !sectionGroups.some((group) => group.ids.includes(item.id)))
            .map((item) => (
              <Section key={item.id} id={item.id} title={item.title}>
                <MarkdownRenderer content={item.body} />
              </Section>
            ))}
        </div>
      </section>

      <section id="interactive-example" className="mt-10 animate-fadeInUp">
        <InteractiveComposite />
      </section>

      <Section
        id="typescript-example"
        title="TypeScript օրինակ"
        subtitle="File / folder — նույն `Item` interface"
        className="mt-10"
      >
        <CodeBlock>{compositeTsExample}</CodeBlock>
        <div className="mt-5 space-y-3 text-slate-700">
          <p>`File` — leaf, `getSize()`-ը վերադարձնում է ֆայլի չափը։</p>
          <p>`Folder` — composite, `Item[]` և `getSize()`-ը գումարում է child-երի չափերը։</p>
          <p>Օգտագործումը՝ միայն `Item`՝ առանց leaf/composite տարբերակման։</p>
        </div>
      </Section>

    </main>
  );
}
