import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "AI Collaboration Syllabus | CMO Academy",
  description:
    "A full syllabus for practical AI collaboration: choose, brief, critique, research, challenge, execute, and verify.",
};

const PLAYBOOKS = [
  {
    id: "choose",
    label: "01",
    shortLabel: "Choose",
    title: "Choosing the right AI workflow",
    strap: "Decide before you delegate.",
    summary:
      "Teach people how to pick the right mode before they reach for the model: quick chat, structured briefing, deep research, supervised execution, or a scheduled task.",
    covers: [
      "When AI is the right tool versus when a checklist, calendar, or human conversation is better",
      "Fast answer vs deep work vs automation",
      "Cost, latency, and model-selection tradeoffs",
      "When to turn a repeated need into a scheduled task",
    ],
    excludes: [
      "Prompt wordsmithing for its own sake",
      "Premature automation",
    ],
    drills: [
      "Triage ten incoming requests into the right mode",
      "Rewrite vague asks into the minimum viable workflow",
    ],
    artifacts: ["Decision rubric", "Mode map", "Escalation triggers"],
  },
  {
    id: "brief",
    label: "02",
    shortLabel: "Brief",
    title: "Briefing playbook",
    strap: "Set the table so the model can think.",
    summary:
      "Show how to hand an AI the right context, constraints, success criteria, source material, and preferred output shape without drowning it in noise.",
    covers: [
      "Task framing, goals, constraints, and non-goals",
      "Context packing and source selection",
      "Defining quality bars, edge cases, and acceptable tradeoffs",
      "Prompt patterns for short, medium, and high-stakes work",
    ],
    excludes: [
      "Magic-prompt mythology",
      "Needless verbosity that hides the actual objective",
    ],
    drills: [
      "Turn a messy voice-note brief into a clean operator prompt",
      "Compare a weak brief to a high-signal brief and explain the delta",
    ],
    artifacts: ["Brief template", "Constraint checklist", "Definition-of-done card"],
  },
  {
    id: "critique",
    label: "03",
    shortLabel: "Critique",
    title: "Critique playbook",
    strap: "Upgrade drafts instead of admiring them.",
    summary:
      "Teach users to use AI as a sharp editor: finding missing logic, weak structure, bland writing, sloppy assumptions, and hidden ambiguity.",
    covers: [
      "Structural critique for writing, plans, product ideas, and presentations",
      "Turning generic feedback into ranked, actionable fixes",
      "Separating taste feedback from correctness feedback",
      "Getting revision proposals instead of vague commentary",
    ],
    excludes: [
      "Empty praise",
      "One-line feedback that cannot be acted on",
    ],
    drills: [
      "Run the same draft through lenient, executive, and adversarial critique lenses",
      "Convert critique into a rewrite plan with priorities",
    ],
    artifacts: ["Critique rubric", "Revision ladder", "Before/after examples"],
  },
  {
    id: "research",
    label: "04",
    shortLabel: "Research",
    title: "Research playbook",
    strap: "From question to evidence-backed synthesis.",
    summary:
      "Cover how to scope research questions, gather sources, track claims, synthesize uncertainty, and come back with something a serious person could actually use.",
    covers: [
      "Scoping a research question so it is answerable",
      "Finding and comparing sources without false confidence",
      "Claim/evidence separation and citation discipline",
      "Turning notes into decision memos, briefings, or reading lists",
    ],
    excludes: [
      "Citation theater",
      "Pretending mixed or missing evidence is settled",
    ],
    drills: [
      "Map a broad topic into an answerable research plan",
      "Produce a synthesis with confidence levels and open questions",
    ],
    artifacts: ["Research plan", "Source log", "Synthesis template"],
  },
  {
    id: "challenge",
    label: "05",
    shortLabel: "Challenge",
    title: "Debate / opposition playbook",
    strap: "Pressure-test the idea before reality does.",
    summary:
      "Use AI to surface objections, rival interpretations, failure modes, and uncomfortable alternatives so the user can think against their own preferred story.",
    covers: [
      "Red-team and opposition modes",
      "Best-case vs worst-case framing",
      "Competing narratives and hidden assumptions",
      "Decision stress tests before commitment",
    ],
    excludes: [
      "Performative contrarianism",
      "Arguments detached from the actual objective",
    ],
    drills: [
      "Run a decision through three adversarial lenses",
      "Generate the strongest reasonable objection to a favored plan",
    ],
    artifacts: ["Opposition prompts", "Risk matrix", "Decision pre-mortem"],
  },
  {
    id: "execute",
    label: "06",
    shortLabel: "Execute",
    title: "Supervised execution playbook",
    strap: "Let AI act, but never drift unsupervised.",
    summary:
      "Teach practical delegated work: bounded tasks, approval gates, check-ins, task ownership, and scheduled tasks for repeatable workflows that should run reliably in the background.",
    covers: [
      "Setting scope, guardrails, and intervention points",
      "Delegating work in chunks with visible milestones",
      "Scheduled tasks: reminders, recurring reviews, briefings, and monitoring loops",
      "How to pause, inspect, resume, or shut down automation safely",
    ],
    excludes: [
      "Blind autonomy",
      "Unbounded agents with vague goals and no review points",
    ],
    drills: [
      "Turn a recurring obligation into a bounded scheduled task",
      "Design a supervised runbook with explicit stop conditions",
    ],
    artifacts: ["Execution contract", "Approval gates", "Scheduled-task checklist"],
  },
  {
    id: "verify",
    label: "07",
    shortLabel: "Verify",
    title: "Verification / trust playbook",
    strap: "Confidence comes after checking.",
    summary:
      "Make verification a first-class habit: test outputs, inspect sources, compare alternatives, and decide what level of trust is earned for the task at hand.",
    covers: [
      "Trust calibration by task type and risk level",
      "Verification loops for writing, research, code, and automation",
      "How to spot polished nonsense quickly",
      "Lightweight review rituals that do not kill momentum",
    ],
    excludes: [
      "Assuming fluency means correctness",
      "Over-reviewing trivial tasks while under-reviewing risky ones",
    ],
    drills: [
      "Build verification plans for low-, medium-, and high-risk tasks",
      "Find and explain failure modes in a plausible but wrong answer",
    ],
    artifacts: ["Trust rubric", "Verification checklist", "Risk-tier guide"],
  },
] as const;

const PHASES = [
  {
    title: "Phase I · Orientation",
    summary: "Learn how to choose the right workflow and construct a brief that gives the model a real chance to succeed.",
    modules: ["Choose", "Brief"],
  },
  {
    title: "Phase II · Sharpening thought",
    summary: "Use critique, research, and opposition modes to improve judgment rather than just generate more words.",
    modules: ["Critique", "Research", "Challenge"],
  },
  {
    title: "Phase III · Guided delivery",
    summary: "Move from thinking to action with supervised execution, scheduled tasks, and proportional verification.",
    modules: ["Execute", "Verify"],
  },
  {
    title: "Phase IV · Capstone",
    summary: "Take one real problem from vague ask to trusted outcome, documenting the workflow choices and verification decisions along the way.",
    modules: ["Integrated run"],
  },
] as const;

const PRINCIPLES = [
  "Use AI to think better, not just faster.",
  "Choose the lightest workflow that can honestly do the job.",
  "Context beats clever phrasing.",
  "Opposition and verification are features, not frictions.",
  "Scheduled tasks are for repeatable obligations, not wishful autonomy.",
] as const;

export default function SyllabusPage() {
  return (
    <div className={styles.page}>
      <div className={styles.heroGlow} aria-hidden />
      <div className={styles.heroMesh} aria-hidden />

      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          CMO<span>Academy</span>
        </Link>
        <nav className={styles.headerNav} aria-label="Syllabus navigation">
          <a href="#playbooks">Playbooks</a>
          <a href="#phases">Phases</a>
          <a href="#capstone">Capstone</a>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Full syllabus</p>
            <h1>Seven playbooks for actually working well with AI.</h1>
            <p className={styles.heroText}>
              This syllabus is designed around the workflow spine we settled on: <strong>Choose, Brief, Critique, Research, Challenge, Execute, Verify</strong>. Scheduled tasks live explicitly inside supervised execution, with routing guidance from workflow selection.
            </p>
            <div className={styles.heroActions}>
              <a href="#playbooks" className={styles.primaryAction}>Browse the playbooks</a>
              <a href="#capstone" className={styles.secondaryAction}>See the capstone flow</a>
            </div>
          </div>

          <aside className={styles.heroPanel} aria-label="Program spine">
            <p className={styles.panelLabel}>Program spine</p>
            <ol className={styles.spineList}>
              {PLAYBOOKS.map((playbook) => (
                <li key={playbook.id}>
                  <span>{playbook.label}</span>
                  <strong>{playbook.shortLabel}</strong>
                </li>
              ))}
            </ol>
            <div className={styles.panelNote}>
              <p className={styles.panelLabel}>Why this set works</p>
              <p>
                It covers the whole arc: before the work, during the work, and the trust decision at the end.
              </p>
            </div>
          </aside>
        </section>

        <section className={styles.principlesSection}>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Operating principles</p>
            <h2>Teach habits, not prompt cargo cults.</h2>
          </div>
          <div className={styles.principlesGrid}>
            {PRINCIPLES.map((principle) => (
              <article key={principle} className={styles.principleCard}>
                {principle}
              </article>
            ))}
          </div>
        </section>

        <section className={styles.playbooksSection} id="playbooks">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Detailed syllabus</p>
            <h2>The seven-playbook structure.</h2>
            <p className={styles.sectionText}>
              Each playbook has a clear scope, explicit exclusions, drills, and artifacts so the syllabus stays practical instead of dissolving into general advice.
            </p>
          </div>

          <div className={styles.playbookList}>
            {PLAYBOOKS.map((playbook) => (
              <article key={playbook.id} className={styles.playbookCard} id={playbook.id}>
                <div className={styles.playbookIntro}>
                  <div>
                    <p className={styles.playbookIndex}>{playbook.label}</p>
                    <h3>{playbook.title}</h3>
                  </div>
                  <p className={styles.playbookStrap}>{playbook.strap}</p>
                </div>

                <p className={styles.playbookSummary}>{playbook.summary}</p>

                <div className={styles.playbookColumns}>
                  <div>
                    <p className={styles.columnLabel}>What it covers</p>
                    <ul>
                      {playbook.covers.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className={styles.columnLabel}>What it is not</p>
                    <ul>
                      {playbook.excludes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className={styles.columnLabel}>Practice drills</p>
                    <ul>
                      {playbook.drills.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={styles.artifactRow}>
                  <p className={styles.columnLabel}>Artifacts</p>
                  <div className={styles.artifactChips}>
                    {playbook.artifacts.map((item) => (
                      <span key={item} className={styles.artifactChip}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.phasesSection} id="phases">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Learning arc</p>
            <h2>Four phases from orientation to capstone.</h2>
          </div>
          <div className={styles.phaseGrid}>
            {PHASES.map((phase) => (
              <article key={phase.title} className={styles.phaseCard}>
                <h3>{phase.title}</h3>
                <p>{phase.summary}</p>
                <div className={styles.phaseModules}>
                  {phase.modules.map((module) => (
                    <span key={module}>{module}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.capstoneSection} id="capstone">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Capstone</p>
            <h2>One real problem, end to end.</h2>
            <p className={styles.sectionText}>
              The final exercise should force a learner to choose the mode, build the brief, critique drafts, research what matters, run opposition, execute a bounded workflow, and verify the result with a trust level they can defend.
            </p>
          </div>

          <div className={styles.capstoneBoard}>
            <div className={styles.capstoneStep}>
              <span>1</span>
              <div>
                <h3>Frame the work</h3>
                <p>Choose the right workflow and explain why a scheduled task is or is not justified.</p>
              </div>
            </div>
            <div className={styles.capstoneStep}>
              <span>2</span>
              <div>
                <h3>Build the brief</h3>
                <p>Provide goals, constraints, source material, review standard, and desired artifact shape.</p>
              </div>
            </div>
            <div className={styles.capstoneStep}>
              <span>3</span>
              <div>
                <h3>Interrogate the work</h3>
                <p>Use critique, research, and opposition to expose weakness before committing to action.</p>
              </div>
            </div>
            <div className={styles.capstoneStep}>
              <span>4</span>
              <div>
                <h3>Execute and verify</h3>
                <p>Run only bounded actions, document review points, and finish with a trust statement backed by checks.</p>
              </div>
            </div>
          </div>

          <div className={styles.finalCallout}>
            <p className={styles.sectionEyebrow}>Bottom line</p>
            <p>
              This syllabus is intentionally opinionated: <strong>scheduled tasks are included</strong>, but only inside supervised execution and only when the workflow-selection layer says automation is genuinely the right move.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
