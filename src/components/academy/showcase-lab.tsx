"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Showcase } from "@/data/academy";
import { playbooksBySlug } from "@/data/academy";
import styles from "./showcase-lab.module.css";

type ShowcaseLabProps = {
  showcases: Showcase[];
  title?: string;
  intro?: string;
};

export function ShowcaseLab({ showcases, title, intro }: ShowcaseLabProps) {
  const [activeSlug, setActiveSlug] = useState(showcases[0]?.slug ?? "");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const activeShowcase = useMemo(
    () => showcases.find((showcase) => showcase.slug === activeSlug) ?? showcases[0],
    [activeSlug, showcases],
  );

  if (!activeShowcase) return null;

  const playbook = playbooksBySlug[activeShowcase.playbookSlug];

  async function copyValue(value: string, field: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((current) => (current === field ? null : current)), 1800);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.cardGrid} role="tablist" aria-label={title ?? "Showcase experiments"}>
        {showcases.map((showcase, index) => {
          const active = showcase.slug === activeShowcase.slug;
          return (
            <button
              key={showcase.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`showcase-panel-${showcase.slug}`}
              id={`showcase-tab-${showcase.slug}`}
              className={`${styles.showcaseCard} ${active ? styles.showcaseCardActive : ""}`}
              onClick={() => setActiveSlug(showcase.slug)}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardIndex}>0{index + 1}</span>
                <span className={styles.cardLane}>{showcase.lane}</span>
              </div>
              <strong>{showcase.title}</strong>
              <p>{showcase.hook}</p>
            </button>
          );
        })}
      </div>

      <section
        className={styles.labPanel}
        id={`showcase-panel-${activeShowcase.slug}`}
        role="tabpanel"
        aria-labelledby={`showcase-tab-${activeShowcase.slug}`}
      >
        <div className={styles.labHeader}>
          <div>
            <p className={styles.eyebrow}>{title ?? "Try it now"}</p>
            <h3>{activeShowcase.title}</h3>
            <p className={styles.intro}>{intro ?? activeShowcase.summary}</p>
          </div>
          <div className={styles.routeCard}>
            <span className={styles.routeLabel}>Deep route</span>
            <strong>{playbook?.title}</strong>
            <p>{playbook?.tagline}</p>
            <Link href={`/academy/${activeShowcase.playbookSlug}`}>Open playbook →</Link>
          </div>
        </div>

        <div className={styles.exampleGrid}>
          <article className={styles.exampleCard}>
            <div className={styles.exampleTop}>
              <p className={styles.exampleLabel}>Example input</p>
              <button type="button" className={styles.copyButton} onClick={() => copyValue(activeShowcase.exampleInput, `${activeShowcase.slug}-input`)}>
                {copiedField === `${activeShowcase.slug}-input` ? "Copied" : "Copy"}
              </button>
            </div>
            <pre>{activeShowcase.exampleInput}</pre>
          </article>

          <article className={styles.exampleCard}>
            <div className={styles.exampleTop}>
              <p className={styles.exampleLabel}>Prompt to try</p>
              <button type="button" className={styles.copyButton} onClick={() => copyValue(activeShowcase.examplePrompt, `${activeShowcase.slug}-prompt`)}>
                {copiedField === `${activeShowcase.slug}-prompt` ? "Copied" : "Copy"}
              </button>
            </div>
            <pre>{activeShowcase.examplePrompt}</pre>
          </article>
        </div>

        <div className={styles.beforeAfterGrid}>
          <article className={styles.beforeCard}>
            <p className={styles.exampleLabel}>Before</p>
            <p>{activeShowcase.beforeText}</p>
          </article>
          <article className={styles.afterCard}>
            <p className={styles.exampleLabel}>After</p>
            <p>{activeShowcase.afterText}</p>
          </article>
        </div>

        <article className={styles.outputCard}>
          <p className={styles.exampleLabel}>What good looks like</p>
          <p className={styles.outputResult}>{activeShowcase.result}</p>
          <pre>{activeShowcase.exampleOutput}</pre>
        </article>
      </section>
    </div>
  );
}
