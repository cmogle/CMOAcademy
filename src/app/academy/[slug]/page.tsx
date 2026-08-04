import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPlaybook, playbooks, playbooksBySlug } from "@/data/academy";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return playbooks.map((playbook) => ({ slug: playbook.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const playbook = getPlaybook(slug);

  if (!playbook) {
    return {
      title: "Playbook not found | CMO Academy",
    };
  }

  return {
    title: `${playbook.title} | CMO Academy`,
    description: playbook.promise,
  };
}

export default async function AcademyPlaybookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const playbook = getPlaybook(slug);

  if (!playbook) notFound();

  const related = playbook.related.map((relatedSlug) => playbooksBySlug[relatedSlug]).filter(Boolean);

  return (
    <div className={styles.page}>
      <div className={styles.glowA} aria-hidden />
      <div className={styles.glowB} aria-hidden />

      <header className={styles.header}>
        <Link href="/academy" className={styles.brand}>
          BriefBuilder<span>Academy</span>
        </Link>
        <nav className={styles.nav} aria-label="Playbook navigation">
          <Link href="/academy">Academy home</Link>
          <a href="#workflow">Workflow</a>
          <a href="#related">Related</a>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{playbook.order} · {playbook.shortTitle}</p>
            <h1>{playbook.title}</h1>
            <p className={styles.tagline}>{playbook.tagline}</p>
            <p className={styles.promise}>{playbook.promise}</p>

            <div className={styles.metaChips}>
              <span>{playbook.duration}</span>
              <span>{playbook.difficulty}</span>
              <span>Page-level material</span>
            </div>
          </div>

          <aside className={styles.heroPanel} aria-label="Quick start">
            <p className={styles.panelLabel}>If you only do one thing today</p>
            <p className={styles.firstMove}>{playbook.firstMove}</p>
            <div className={styles.panelBlock}>
              <p className={styles.panelLabel}>Best used when</p>
              <ul>
                {playbook.todayUseCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className={styles.grid}>
          <article className={styles.card}>
            <p className={styles.cardLabel}>What you should get from this page</p>
            <ul>
              {playbook.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className={styles.card}>
            <p className={styles.cardLabel}>You should leave with</p>
            <ul>
              {playbook.leaveWith.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className={styles.promptSection}>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Start doing the thing</p>
            <h2>Starter prompt.</h2>
          </div>
          <article className={styles.promptCard}>
            <p className={styles.promptIntro}>
              If you want immediate value, copy this, fill in the brackets, and run it on a real task today.
            </p>
            <pre className={styles.promptBox}>{playbook.starterPrompt}</pre>
          </article>
        </section>

        <section className={styles.quickStartSection}>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Quick start</p>
            <h2>Do this in order.</h2>
          </div>
          <article className={styles.card}>
            <ol>
              {playbook.quickStart.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </article>
        </section>

        <section className={styles.workflowSection} id="workflow">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Core workflow</p>
            <h2>How to run this playbook.</h2>
          </div>
          <div className={styles.workflowSteps}>
            {playbook.workflow.map((item, index) => (
              <article key={item} className={styles.stepCard}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.columns}>
          <article className={styles.columnCard}>
            <p className={styles.cardLabel}>Practice drills</p>
            <ul>
              {playbook.drills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className={styles.columnCard}>
            <p className={styles.cardLabel}>Common mistakes</p>
            <ul>
              {playbook.mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className={styles.columnCard}>
            <p className={styles.cardLabel}>Useful artifacts</p>
            <div className={styles.chipWrap}>
              {playbook.artifacts.map((item) => (
                <span key={item} className={styles.chip}>{item}</span>
              ))}
            </div>
          </article>
        </section>

        <section className={styles.scenarioSection}>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Try it on real life</p>
            <h2>Scenarios to practice on.</h2>
          </div>
          <div className={styles.scenarioGrid}>
            {playbook.scenarios.map((item) => (
              <article key={item} className={styles.scenarioCard}>{item}</article>
            ))}
          </div>
        </section>

        <section className={styles.relatedSection} id="related">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Continue the spine</p>
            <h2>Related playbooks.</h2>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <Link key={item.slug} href={`/academy/${item.slug}`} className={styles.relatedCard}>
                <span className={styles.relatedIndex}>{item.order}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
