export type DiscoveryNeed =
  | "clarity"
  | "quality"
  | "research"
  | "challenge"
  | "automation"
  | "trust"
  | "selection";

export type Playbook = {
  slug: string;
  order: string;
  shortTitle: string;
  title: string;
  tagline: string;
  promise: string;
  todayUseCases: string[];
  outcomes: string[];
  quickStart: string[];
  workflow: string[];
  drills: string[];
  mistakes: string[];
  artifacts: string[];
  scenarios: string[];
  related: string[];
  discoveryTags: DiscoveryNeed[];
  duration: string;
  difficulty: string;
  firstMove: string;
  starterPrompt: string;
  leaveWith: string[];
};

export type Showcase = {
  slug: string;
  lane: "Personal" | "Professional";
  title: string;
  hook: string;
  summary: string;
  result: string;
  playbookSlug: string;
  supportingSlugs: string[];
  exampleInput: string;
  examplePrompt: string;
  beforeText: string;
  afterText: string;
  exampleOutput: string;
};

export type TodayRoute = {
  id: DiscoveryNeed;
  label: string;
  description: string;
  recommended: string[];
};

export const playbooks: Playbook[] = [
  {
    slug: "choose",
    order: "01",
    shortTitle: "Choose",
    title: "Choosing the right AI workflow",
    tagline: "Decide before you delegate.",
    promise:
      "Learn how to choose between quick chat, structured briefing, deeper research, challenge mode, supervised execution, and scheduled tasks before you burn time or trust.",
    todayUseCases: [
      "You are not sure whether this needs AI at all",
      "You need to decide between a cheap fast pass and a slower higher-effort workflow",
      "A repeated obligation might deserve a recurring automation or scheduled task",
    ],
    outcomes: [
      "Match task shape to the lightest honest workflow",
      "Avoid over-automating vague work",
      "Know when to escalate from chat to research or execution",
    ],
    quickStart: [
      "Name the output you actually need",
      "Mark the task as one of: answer, draft, decision, research, execution, or reminder",
      "Choose the smallest workflow that can produce a trustworthy result",
    ],
    workflow: [
      "Define the job and the risk if it goes wrong",
      "Estimate whether the task is one-shot, iterative, or recurring",
      "Pick the mode: chat, brief, critique, research, challenge, execute, or scheduled task",
      "Set a review point before work begins",
    ],
    drills: [
      "Sort ten real requests into the right workflow",
      "Rewrite three vague asks into mode-specific task briefs",
    ],
    mistakes: [
      "Using heavyweight workflows for tiny questions",
      "Turning a fuzzy desire into automation before the process is stable",
      "Choosing a model or tool based on brand or hype instead of task shape",
    ],
    artifacts: ["Mode map", "Escalation rubric", "Automation readiness checklist"],
    scenarios: [
      "Inbox triage: answer now, research later, or schedule follow-up",
      "A weekly team summary that should maybe become a recurring task",
    ],
    related: ["brief", "execute", "verify"],
    discoveryTags: ["selection", "automation", "trust"],
    duration: "15–25 min",
    difficulty: "Beginner",
    firstMove: "Ask: what would success look like in one sentence?",
    starterPrompt:
      "I need help choosing the right AI workflow for this task. My task is: [describe it]. The output I need is: [describe output]. The cost of being wrong is: [low/medium/high + why]. Tell me whether this should be a quick chat, a structured brief, deeper research, critique, challenge, supervised execution, or a recurring scheduled task. Explain your recommendation in a short table and name the lightest honest next step.",
    leaveWith: ["a recommended mode", "a reasoned next step", "a clearer sense of task risk"],
  },
  {
    slug: "brief",
    order: "02",
    shortTitle: "Brief",
    title: "Briefing playbook",
    tagline: "Set the table so the model can think.",
    promise:
      "Move from vague prompting to controlled delegation by providing the context, constraints, source material, and definition of done the work actually needs.",
    todayUseCases: [
      "You keep getting generic first drafts",
      "You need a decision memo, operating brief, or structured output",
      "A model keeps missing hidden constraints or audience context",
    ],
    outcomes: [
      "Produce stronger first passes with less backtracking",
      "Clarify the audience, tone, and success criteria upfront",
      "Surface assumptions and missing information earlier",
    ],
    quickStart: [
      "Write who the output is for",
      "Name what must be included and what must be excluded",
      "Ask for assumptions, gaps, and structure before polish",
    ],
    workflow: [
      "State the job to be done",
      "Add context, stakes, constraints, and source inputs",
      "Define the output shape and quality bar",
      "Request a first pass plus visible assumptions and questions",
      "Inspect the brief before blaming the model",
    ],
    drills: [
      "Turn a rambling voice note into a decision-ready brief",
      "Compare a weak brief and a sharp brief side-by-side",
    ],
    mistakes: [
      "Hiding the audience or decision owner",
      "Asking for polish before structure",
      "Stuffing in irrelevant context just because it might help",
    ],
    artifacts: ["Delegation brief", "Definition-of-done card", "Constraint checklist"],
    scenarios: [
      "Drafting a recommendation memo from scattered notes",
      "Preparing a meeting brief with clear asks and constraints",
    ],
    related: ["critique", "choose"],
    discoveryTags: ["clarity", "quality"],
    duration: "20–30 min",
    difficulty: "Beginner",
    firstMove: "Write the intended audience before you write the ask.",
    starterPrompt:
      "Help me turn this into a strong AI brief. Audience: [who this is for]. Job to be done: [what needs to happen]. Context and source material: [paste notes]. Constraints: [time/tone/must include/must avoid]. Before writing the final output, first show me: 1) your understanding of the task, 2) missing assumptions or gaps, and 3) a proposed structure. Then produce the brief.",
    leaveWith: ["a reusable brief", "clear assumptions and gaps", "a better first draft request"],
  },
  {
    slug: "critique",
    order: "03",
    shortTitle: "Critique",
    title: "Critique playbook",
    tagline: "Upgrade drafts instead of admiring them.",
    promise:
      "Use AI as an editor and reviewer that can expose weak logic, thin evidence, repetitive writing, and hidden ambiguity before the work leaves your desk.",
    todayUseCases: [
      "The draft sounds polished but unconvincing",
      "You need structured revision instead of another rewrite roulette",
      "You want executive, adversarial, or domain-specific feedback",
    ],
    outcomes: [
      "Separate correctness issues from style issues",
      "Turn critique into ranked changes",
      "Build faster draft → critique → revise loops",
    ],
    quickStart: [
      "Ask for the three highest-leverage problems, not a general opinion",
      "Request severity-ranked findings with examples",
      "Only then ask for a revision plan or rewrite",
    ],
    workflow: [
      "Define the review lens and standard",
      "Get findings grouped by severity",
      "Convert findings into a rewrite plan",
      "Revise against the plan and re-check only the changed risks",
    ],
    drills: [
      "Review the same draft as an executive, skeptic, and editor",
      "Turn commentary into an explicit revision ladder",
    ],
    mistakes: [
      "Asking if something is good instead of where it fails",
      "Accepting vague feedback like 'make it stronger'",
      "Rewriting everything instead of fixing what matters most",
    ],
    artifacts: ["Critique table", "Revision ladder", "Lens library"],
    scenarios: [
      "Improving a pitch deck narrative",
      "Turning a soft strategy memo into a sharper recommendation",
    ],
    related: ["brief", "verify", "challenge"],
    discoveryTags: ["quality", "trust"],
    duration: "20–35 min",
    difficulty: "Beginner–Intermediate",
    firstMove: "Ask for the biggest weaknesses before asking for better prose.",
    starterPrompt:
      "Critique this draft like a sharp reviewer, not a cheerleader. Goal of the piece: [goal]. Audience: [audience]. Standard it should meet: [standard]. Draft: [paste draft]. Give me the 5 highest-leverage problems, rank them by severity, quote the exact lines causing the issue, and then propose a revision plan in order. Do not rewrite yet unless I ask.",
    leaveWith: ["a ranked critique", "a revision plan", "a sharper second draft path"],
  },
  {
    slug: "research",
    order: "04",
    shortTitle: "Research",
    title: "Research playbook",
    tagline: "From question to evidence-backed synthesis.",
    promise:
      "Scope better questions, gather stronger sources, separate evidence from inference, and return with a synthesis someone serious could actually act on.",
    todayUseCases: [
      "You need to understand a topic fast without trusting the first summary",
      "You are comparing options, vendors, or positions",
      "You need a short briefing from a bounded source pack",
    ],
    outcomes: [
      "Create answerable research plans",
      "Track claims and contradictions visibly",
      "Produce synthesis with confidence levels and open questions",
    ],
    quickStart: [
      "Write the question in a way that someone could prove wrong",
      "Bound the source set before synthesis",
      "Ask for claims, evidence, uncertainty, and missing data separately",
    ],
    workflow: [
      "Define the question and decision context",
      "Assemble a bounded source pack",
      "Extract claims and evidence before summarizing",
      "Mark uncertainty, contradictions, and gaps",
      "Synthesize only after the evidence layer is visible",
    ],
    drills: [
      "Turn a broad topic into a research plan with search branches",
      "Produce a briefing note with confidence flags and open questions",
    ],
    mistakes: [
      "Treating summaries as evidence",
      "Blending sourced facts with model inference",
      "Over-trusting citations you have not spot-checked",
    ],
    artifacts: ["Research plan", "Evidence table", "Synthesis memo"],
    scenarios: [
      "Comparing AI tooling options for a team",
      "Building a briefing note from a messy source pack",
    ],
    related: ["challenge", "verify", "choose"],
    discoveryTags: ["research", "trust"],
    duration: "30–45 min",
    difficulty: "Intermediate",
    firstMove: "Define the real question before gathering more links.",
    starterPrompt:
      "I need an evidence-backed synthesis, not a vibes summary. My question is: [question]. Decision context: [why this matters]. Source set: [paste links/text/files]. First extract claims, evidence, contradictions, and unknowns separately. Then produce a short synthesis with confidence levels, open questions, and the one next action this research supports.",
    leaveWith: ["an evidence table", "a synthesis with confidence", "clear open questions"],
  },
  {
    slug: "challenge",
    order: "05",
    shortTitle: "Challenge",
    title: "Debate / opposition playbook",
    tagline: "Pressure-test the idea before reality does.",
    promise:
      "Use structured disagreement to surface objections, rival interpretations, failure modes, and hidden assumptions before a plan hardens into action.",
    todayUseCases: [
      "You have a recommendation that feels too neat",
      "You need red-team pressure before sending something senior",
      "A decision has real downside and you want stronger opposition prep",
    ],
    outcomes: [
      "Generate better objections and counterarguments",
      "Stress-test the decision standard, not just the wording",
      "Revise with more realism and less self-confirmation",
    ],
    quickStart: [
      "State the decision question and the standard for success",
      "Give each lens a distinct priority or worldview",
      "Demand objections, assumptions, and failure modes — not just opinions",
    ],
    workflow: [
      "Start with a grounded brief or synthesis",
      "Define 3–5 distinct challenge lenses",
      "Collect structured objections and evidence gaps",
      "Write an opposition-prep note",
      "Revise or delay the decision based on what changed",
    ],
    drills: [
      "Run one recommendation through three adversarial lenses",
      "Write the strongest reasonable case against your preferred option",
    ],
    mistakes: [
      "Treating roleplay as proof",
      "Choosing redundant lenses that all agree",
      "Running a debate with no revision step afterwards",
    ],
    artifacts: ["Opposition-prep memo", "Pre-mortem grid", "Decision stress test"],
    scenarios: [
      "Pressure-testing a product proposal",
      "Challenging a vendor selection before sign-off",
    ],
    related: ["research", "critique", "verify"],
    discoveryTags: ["challenge", "quality", "trust"],
    duration: "25–40 min",
    difficulty: "Intermediate",
    firstMove: "Ask: what would the smartest skeptic say is missing?",
    starterPrompt:
      "Pressure-test this idea. Decision or recommendation: [paste it]. Success standard: [what good looks like]. I want you to act as 3 distinct critics: [lens 1], [lens 2], [lens 3]. For each one, give the strongest objections, hidden assumptions, likely failure modes, and what evidence would change their mind. End with a pre-mortem and the revision I should make before sending this onward.",
    leaveWith: ["stronger objections", "a pre-mortem", "a tougher final recommendation"],
  },
  {
    slug: "execute",
    order: "06",
    shortTitle: "Execute",
    title: "Supervised execution playbook",
    tagline: "Let AI act, but never drift unsupervised.",
    promise:
      "Design bounded delegated work with checkpoints, approvals, stop conditions, and recurring scheduled tasks for obligations that should run in the background without becoming chaos.",
    todayUseCases: [
      "You want an agent to do work, not just advise",
      "A recurring review, reminder, or digest should become a scheduled task",
      "You need a safe runbook for automation with visible intervention points",
    ],
    outcomes: [
      "Turn vague automation wishes into bounded runbooks",
      "Use checkpoints and stop conditions before something runs away",
      "Build scheduled tasks that feel useful rather than annoying or risky",
    ],
    quickStart: [
      "Make the task narrow enough to review",
      "Define what must happen before execution and what must never happen automatically",
      "Set a cadence, owner, and stop rule for any scheduled task",
    ],
    workflow: [
      "Define scope, inputs, output, owner, and deadline or cadence",
      "Add approval gates and failure states",
      "Launch the task or schedule only after the runbook is explicit",
      "Inspect outputs on a fixed review rhythm",
      "Pause, revise, or kill the workflow when drift appears",
    ],
    drills: [
      "Turn a recurring obligation into a safe scheduled task",
      "Draft an execution contract for a bounded agent run",
    ],
    mistakes: [
      "Confusing repetition with automation readiness",
      "Creating scheduled tasks without a clear owner or review point",
      "Letting an agent broaden scope because the prompt never defined the edges",
    ],
    artifacts: ["Execution contract", "Scheduled-task checklist", "Intervention runbook"],
    scenarios: [
      "A nightly briefing that should escalate only when meaningful change occurs",
      "A supervised coding task with explicit review and acceptance gates",
    ],
    related: ["choose", "verify", "brief"],
    discoveryTags: ["automation", "selection", "trust"],
    duration: "30–45 min",
    difficulty: "Intermediate–Advanced",
    firstMove: "Name the stop condition before you name the automation.",
    starterPrompt:
      "Help me design a supervised AI execution runbook. Task: [what should happen]. Inputs available: [inputs]. Desired output: [output]. Human owner: [owner]. Cadence or deadline: [cadence/deadline]. What the AI may do automatically: [allowed actions]. What requires approval: [approval gates]. What must never happen automatically: [forbidden actions]. Define checkpoints, stop conditions, failure states, and a review rhythm. If this should be a recurring scheduled task, say so and specify the cadence.",
    leaveWith: ["an execution runbook", "approval gates and stop conditions", "a safer automation setup"],
  },
  {
    slug: "verify",
    order: "07",
    shortTitle: "Verify",
    title: "Verification / trust playbook",
    tagline: "Confidence comes after checking.",
    promise:
      "Build proportional trust: test outputs, inspect sources, compare alternatives, and make explicit what level of confidence the work has actually earned.",
    todayUseCases: [
      "You need to decide whether an output is safe to use",
      "A polished answer might be wrong or incomplete",
      "You need a repeatable review standard for writing, research, code, or automation",
    ],
    outcomes: [
      "Calibrate trust by task risk",
      "Use lightweight checks for low-risk work and deeper checks when stakes rise",
      "Spot polished nonsense faster",
    ],
    quickStart: [
      "Classify the task as low, medium, or high consequence",
      "Choose one direct check that would expose the most serious failure",
      "Write a trust statement: what was checked, and what remains uncertain",
    ],
    workflow: [
      "Define the consequence of failure",
      "Pick a verification method matched to that consequence",
      "Run the check: source check, test, diff review, comparison, or human approval",
      "Document remaining uncertainty",
      "Only then decide whether to ship, revise, or stop",
    ],
    drills: [
      "Create trust thresholds for three different task types",
      "Find the hidden flaws in a persuasive but wrong answer",
    ],
    mistakes: [
      "Assuming fluency means correctness",
      "Over-reviewing trivial work while under-reviewing risky work",
      "Treating citations or confidence language as proof",
    ],
    artifacts: ["Trust rubric", "Verification checklist", "Risk-tier guide"],
    scenarios: [
      "Checking a recommendation memo before it goes upward",
      "Deciding whether a recurring automated summary is trustworthy enough to rely on",
    ],
    related: ["research", "execute", "critique"],
    discoveryTags: ["trust", "quality", "research"],
    duration: "15–30 min",
    difficulty: "Beginner–Advanced",
    firstMove: "Ask: what single check would most quickly reveal if this is unsafe to trust?",
    starterPrompt:
      "Help me verify whether this output is trustworthy enough to use. Task/output: [paste it]. Consequence of being wrong: [low/medium/high + why]. Check it using the most appropriate method: source inspection, comparison, direct test, diff review, or human-approval recommendation. Tell me 1) what was checked, 2) what still remains uncertain, 3) whether I should ship, revise, or stop, and 4) the single highest-value additional check if I need more confidence.",
    leaveWith: ["a trust decision", "visible uncertainty", "the next best verification step"],
  },
];

export const showcases: Showcase[] = [
  {
    slug: "weekly-reset",
    lane: "Personal",
    title: "Turn a brain dump into a calm weekly plan",
    hook: "When life feels noisy, start here.",
    summary:
      "Dump every open loop, half-idea, and obligation into one place, then use AI to shape it into a realistic week instead of a guilt spiral.",
    result: "You leave with a one-page weekly map and a first move for today.",
    playbookSlug: "brief",
    supportingSlugs: ["choose", "verify"],
    exampleInput:
      "Things in my head right now:\n- Need to reschedule dentist\n- Finish Q2 hiring memo\n- Mum coming Thursday\n- Gym has slipped again\n- Renew car insurance before Friday\n- Too many tabs open on the market map",
    examplePrompt:
      "Turn this brain dump into a calm weekly plan. Group it into: must do, should do, could do, and not this week. Flag anything time-sensitive, suggest one focus for Monday, and keep the plan realistic for someone with limited energy.",
    beforeText: "A pile of open loops that all feel equally urgent.",
    afterText: "A humane week with clear priorities, timing, and permission to ignore the rest.",
    exampleOutput:
      "Must do: renew car insurance by Friday; reschedule dentist; finish Q2 hiring memo.\nShould do: prep guest room before Thursday; book 2 gym sessions.\nCould do: review market-map tabs for 30 minutes.\nNot this week: any new side-project planning.\nMonday focus: close the hiring memo before lunch, then do the dentist call.",
  },
  {
    slug: "decision-pressure-test",
    lane: "Professional",
    title: "Pressure-test a decision before you send it",
    hook: "Useful when the recommendation looks too tidy.",
    summary:
      "Give AI the draft case, then make it act like your smartest skeptic so weak logic, soft assumptions, and avoidable objections show up before the meeting does.",
    result: "You ship a sharper recommendation and know where it can break.",
    playbookSlug: "challenge",
    supportingSlugs: ["critique", "verify"],
    exampleInput:
      "Recommendation draft: We should consolidate three small vendors into one strategic supplier by July to reduce cost and simplify governance. Main upside: 14% savings and one contract owner.",
    examplePrompt:
      "Act as three critics: CFO, operations lead, and risk officer. Stress-test this recommendation. For each critic, give the strongest objection, what assumption they are attacking, what evidence would calm them, and the exact revision I should make before sending this onward.",
    beforeText: "A recommendation that sounds neat because no one has pushed back yet.",
    afterText: "A stronger case with the real objections answered before the meeting starts.",
    exampleOutput:
      "CFO objection: savings estimate ignores switching costs in quarter one. Revision: add a transition-cost bridge and payback month.\nOperations objection: July is too aggressive for cutover. Revision: phase supplier migration by workflow.\nRisk objection: concentration risk increases. Revision: document fallback supplier and exit clause.",
  },
  {
    slug: "messy-notes-to-brief",
    lane: "Professional",
    title: "Turn messy notes into a clean brief",
    hook: "Great for meetings, voice notes, and scattered docs.",
    summary:
      "Take raw material that nobody wants to read and convert it into a clear brief with audience, stakes, constraints, and next actions.",
    result: "You get something another person can actually use.",
    playbookSlug: "brief",
    supportingSlugs: ["critique", "verify"],
    exampleInput:
      "Notes from call:\n- APAC bank wants faster launch story\n- worried we sound generic\n- wants proof we can support treasury + retail together\n- event in Singapore in 3 weeks\n- team split on whether to lead with platform or outcomes\n- Conor wants a draft tomorrow morning",
    examplePrompt:
      "Turn these notes into a briefing memo. Include: audience, stakes, core problem, recommended narrative angle, supporting proof points still needed, and next actions by tomorrow morning. Show assumptions first, then the memo.",
    beforeText: "Fragments that make sense only to the person who was in the room.",
    afterText: "A usable briefing memo someone else can pick up and act on immediately.",
    exampleOutput:
      "Audience: internal deal team preparing Singapore event narrative.\nCore problem: current story sounds generic and does not prove integrated treasury + retail capability.\nRecommendation: lead with outcomes, then platform proof.\nNext actions by tomorrow: collect two proof points, draft revised storyline, confirm event audience.",
  },
  {
    slug: "article-to-action",
    lane: "Personal",
    title: "Read one long thing and keep only what matters",
    hook: "For people who save too much and apply too little.",
    summary:
      "Use AI to turn an article, transcript, or source pack into claims, takeaways, open questions, and one action worth trying this week.",
    result: "You finish with signal, not just summary.",
    playbookSlug: "research",
    supportingSlugs: ["verify", "challenge"],
    exampleInput:
      "Source: 45-minute podcast transcript on how product teams use customer interviews badly. I care because our own interviews keep producing fluffy insight slides instead of decision-ready evidence.",
    examplePrompt:
      "Extract the 5 most useful claims from this source, the evidence behind each one, what still feels uncertain, and the single practice I should test this week. End with a one-paragraph 'why this matters for us' note.",
    beforeText: "Another saved article or transcript that probably never changes behavior.",
    afterText: "A short evidence-backed note plus one concrete experiment worth trying now.",
    exampleOutput:
      "Claim 1: teams ask leading questions and then over-read agreement as insight. Evidence: three interview examples from the transcript.\nThis week’s experiment: rewrite the next interview guide to remove solution-leading questions and require one verbatim quote per finding.",
  },
  {
    slug: "trusted-recurring-roundup",
    lane: "Professional",
    title: "Set up a recurring roundup people will actually trust",
    hook: "Automation is only helpful when it earns confidence.",
    summary:
      "Design a bounded recurring AI task with a cadence, owner, stop rule, and review habit so it helps in the background without becoming spam or risk.",
    result: "You get a useful recurring workflow instead of vague automation theater.",
    playbookSlug: "execute",
    supportingSlugs: ["choose", "verify"],
    exampleInput:
      "Goal: send a Monday 8am market roundup for the leadership team. Inputs: top 8 sources only. Must include: major moves, why they matter, links, and confidence flags. Must never send if fewer than 4 credible source updates are available.",
    examplePrompt:
      "Design this as a supervised recurring AI workflow. Define the schedule, inputs, owner, stop condition, approval step, failure mode, and a first draft of the roundup template. Keep it trustworthy, not magical.",
    beforeText: "A hand-wavey idea for automation that becomes noise the moment nobody owns it.",
    afterText: "A bounded routine with clear sources, checkpoints, and a stop rule people can trust.",
    exampleOutput:
      "Cadence: Mondays at 8am draft, 8:10am owner review, 8:20am send.\nStop condition: do not send if fewer than 4 qualified source updates or if confidence on a lead item is low.\nTemplate: 3 headlines, why each matters, source links, confidence note, open questions.",
  },
];

export const todayRoutes: TodayRoute[] = [
  {
    id: "clarity",
    label: "Make sense of a messy idea",
    description: "Turn scattered notes, context, and half-thoughts into a clean ask the model can actually help with.",
    recommended: ["brief", "choose"],
  },
  {
    id: "quality",
    label: "Improve something I already drafted",
    description: "Use AI like an editor, not a slot machine, and focus on the changes that matter most.",
    recommended: ["critique", "verify", "challenge"],
  },
  {
    id: "research",
    label: "Turn sources into something I can use",
    description: "Move from tabs and transcripts to evidence, synthesis, and one useful next move.",
    recommended: ["research", "verify"],
  },
  {
    id: "challenge",
    label: "Pressure-test a decision",
    description: "Ask for the strongest reasonable objections before you commit to the recommendation.",
    recommended: ["challenge", "research"],
  },
  {
    id: "automation",
    label: "Set up something that runs every week",
    description: "Treat recurring AI help as supervised execution with checkpoints, not magic.",
    recommended: ["execute", "choose", "verify"],
  },
  {
    id: "selection",
    label: "Figure out the right AI move first",
    description: "When you're not even sure what kind of workflow this needs, start with task shape and risk.",
    recommended: ["choose", "verify"],
  },
  {
    id: "trust",
    label: "Decide whether to trust the result",
    description: "Match the verification effort to the cost of being wrong.",
    recommended: ["verify", "critique", "research"],
  },
];

export const discoveryPrompts = todayRoutes;

export const playbooksBySlug = Object.fromEntries(playbooks.map((playbook) => [playbook.slug, playbook])) as Record<string, Playbook>;

export function getPlaybook(slug: string) {
  return playbooksBySlug[slug] ?? null;
}
