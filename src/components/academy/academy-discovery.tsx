"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { DiscoveryNeed } from "@/data/academy";
import { playbooksBySlug, todayRoutes } from "@/data/academy";
import styles from "./academy-discovery.module.css";

export function AcademyDiscovery() {
  const [selectedNeed, setSelectedNeed] = useState<DiscoveryNeed>("clarity");

  const prompt = useMemo(
    () => todayRoutes.find((item) => item.id === selectedNeed) ?? todayRoutes[0],
    [selectedNeed],
  );

  const recommended = prompt.recommended.map((slug) => playbooksBySlug[slug]).filter(Boolean);

  return (
    <section className={styles.discovery} aria-labelledby="academy-discovery-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Need-led entry</p>
        <h2 id="academy-discovery-title">What do you need help with today?</h2>
        <p className={styles.text}>
          If the showcase cards sparked an idea, use this next. Pick the actual job in front of you and the academy will route you to the most useful deep page instead of making you browse cold.
        </p>
      </div>

      <div className={styles.panel}>
        <div className={styles.optionGrid} role="list" aria-label="Today routes">
          {todayRoutes.map((item) => {
            const active = item.id === selectedNeed;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.option} ${active ? styles.optionActive : ""}`}
                onClick={() => setSelectedNeed(item.id)}
                aria-pressed={active}
              >
                <span className={styles.optionTitle}>{item.label}</span>
                <span className={styles.optionText}>{item.description}</span>
              </button>
            );
          })}
        </div>

        <aside className={styles.recommendation} aria-live="polite">
          <p className={styles.recommendationLabel}>Best next move</p>
          <h3>{prompt.label}</h3>
          <p className={styles.recommendationText}>{prompt.description}</p>
          <div className={styles.recommendationList}>
            {recommended.map((playbook) => (
              <Link key={playbook.slug} href={`/academy/${playbook.slug}`} className={styles.recommendationCard}>
                <span className={styles.recommendationIndex}>{playbook.order}</span>
                <div>
                  <strong>{playbook.title}</strong>
                  <p>{playbook.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
