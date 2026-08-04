import Link from "next/link";
import type { Metadata } from "next";
import { AcademyDiscovery } from "@/components/academy/academy-discovery";
import { ShowcaseLab } from "@/components/academy/showcase-lab";
import { playbooks, showcases } from "@/data/academy";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AI Academy | CMO Academy",
  description:
    "A practical AI field guide with showcase-first discovery, job-to-be-done routing, and deeper playbooks underneath.",
};

export default function AcademyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.glowA} aria-hidden />
      <div className={styles.glowB} aria-hidden />

      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          CMO<span>Academy</span>
        </Link>
        <nav className={styles.nav} aria-label="Academy navigation">
          <a href="#showcase">This week</a>
          <a href="#finder">Today</a>
          <a href="#playbooks">Deep dives</a>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Capability showcase + deeper system</p>
            <h1>Start with a useful win, not a syllabus.</h1>
            <p className={styles.heroText}>
              The right feel here is not “welcome to the curriculum.” It’s “here are five things you can do this week that make AI feel real,” followed by a cleaner way to find the exact deeper page you need today.
            </p>
            <div className={styles.heroActions}>
              <a href="#showcase" className={styles.primaryAction}>See the 5 useful wins</a>
              <a href="#finder" className={styles.secondaryAction}>Find today’s route</a>
            </div>
          </div>

          <aside className={styles.heroPanel} aria-label="Academy stance">
            <p className={styles.panelLabel}>What changed</p>
            <div className={styles.metricGrid}>
              <div>
                <strong>Show</strong>
                <span>what AI can do before asking people to study it</span>
              </div>
              <div>
                <strong>Route</strong>
                <span>people by the job they have today</span>
              </div>
              <div>
                <strong>Deepen</strong>
                <span>only after interest has been earned</span>
              </div>
            </div>
          </aside>
        </section>

        <section className={styles.showcaseSection} id="showcase">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>This week</p>
            <h2>Five useful things to try with AI.</h2>
            <p className={styles.sectionText}>
              This is the possibility-led path for people who do not yet know what they want. Each card is a concrete transformation with a visible payoff and a deeper route underneath.
            </p>
          </div>

          <ShowcaseLab
            showcases={showcases}
            title="Five useful wins"
            intro="Each example is meant to be stolen. Open a card, copy the prompt, and inspect the before → after shape so the capability feels concrete fast."
          />
        </section>

        <section id="finder">
          <AcademyDiscovery />
        </section>

        <section className={styles.playbooksSection} id="playbooks">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Deep dives</p>
            <h2>Go deeper when you’re ready.</h2>
            <p className={styles.sectionText}>
              The showcase layer gets people moving. The playbook pages hold the durable thinking: when to use the move, how to run it, common mistakes, practice drills, artifacts, and related routes.
            </p>
          </div>

          <div className={styles.playbookGrid}>
            {playbooks.map((playbook) => (
              <Link key={playbook.slug} href={`/academy/${playbook.slug}`} className={styles.playbookCard}>
                <div className={styles.playbookTop}>
                  <span className={styles.playbookIndex}>{playbook.order}</span>
                  <span className={styles.playbookMeta}>{playbook.duration} · {playbook.difficulty}</span>
                </div>
                <h3>{playbook.title}</h3>
                <p className={styles.playbookTagline}>{playbook.tagline}</p>
                <p className={styles.playbookPromise}>{playbook.promise}</p>
                <div className={styles.cardFooter}>
                  <span>{playbook.artifacts[0]}</span>
                  <span>Open page →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
