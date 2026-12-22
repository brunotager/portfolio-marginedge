import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { VisualBlock } from "@/components/ui/VisualBlock";
import { CometRevenueChart } from "@/components/ui/CometRevenueChart";
import { AgentBehaviorSpecCard } from "@/components/ui/AgentBehaviorSpecCard";

interface CaseStudyData {
  name: string;
  subhead: string;
  subtitle?: string;
  decisionsBeforeIteration?: boolean;
  contained_visuals?: string[];
  non_looping_visuals?: string[];
  visual_problem?: string | string[];
  alt_problem?: string | string[];
  visual_problem_bottom?: string | string[];
  alt_problem_bottom?: string | string[];
  visual_iteration_title?: string | string[];
  alt_iteration_title?: string | string[];
  visual_iteration?: string | string[];
  alt_iteration?: string | string[];
  visual_shift?: string | string[];
  alt_shift?: string | string[];
  visual_decisions_title?: string | string[];
  alt_decisions_title?: string | string[];
  visual_decisions_bottom?: string | string[];
  alt_decisions_bottom?: string | string[];
  visual_outcome?: string | string[];
  alt_outcome?: string | string[];
  custom_outcome_visual?: ReactNode;
  problem: {
    paragraphs?: ReactNode[];
    list?: ReactNode[];
    conclusion?: ReactNode[];
  };
  context: {
    items?: { label: string; value: ReactNode }[];
    constraintsPrompt?: ReactNode;
    constraints?: string[];
  };
  insight: {
    prompt?: ReactNode;
    list?: string[];
    conclusion?: ReactNode[];
  };
  bet: {
    paragraphs?: ReactNode[];
    list?: string[];
  };
  iteration: {
    paragraphs?: ReactNode[];
    visual_inline?: string | string[];
    alt_inline?: string | string[];
    prompt?: ReactNode;
    list?: ReactNode[];
    conclusion?: ReactNode[];
    secondWave?: {
      prompt?: ReactNode;
      list?: ReactNode[];
      conclusion?: ReactNode[];
    };
  };
  shift?: {
    paragraphs?: ReactNode[];
    list?: ReactNode[];
  };
  decisionsIntro?: string;
  decisions?: { feature: string; rationale: string; visual?: ReactNode }[];
  decisionsConclusion?: string;
  outcome: {
    metrics?: { value: string; label: string }[];
    intro?: string;
    fullWidthDetails?: ReactNode[];
    methodologyNote?: string;
    improvedLabel?: string;
    improved?: ReactNode[];
    challengingLabel?: string;
    challenging?: ReactNode[];
    nextStepsLabel?: string;
    nextStepsIntro?: string;
    nextSteps?: ReactNode[];
  };
  perspectiveTitle?: string;
  perspective: {
    paragraphs?: string[];
    list?: string[];
    conclusion?: string[];
  };
}

const CASE_STUDY_META: Record<string, { title: string; description: string }> = {
  "comet-ping-pong": {
    title: "Comet Ping Pong: Operational UX | Bruno Tager",
    description:
      "How I rebuilt a high-volume restaurant's POS, KDS, and online ordering operations to drive $554K+ in commission-free direct online sales and automate 90.6% of off-premise revenue.",
  },
  codiris: {
    title: "Codiris: Agentic UX | Bruno Tager",
    description:
      "Designing an agentic workspace where teams build software with AI—shipped to 200 beta users with staged checkpoints, strict harnesses, and a non-linear v2 workspace.",
  },
  "fit-and-fun": {
    title: "Fit & Fun: Behavioral Design | Bruno Tager",
    description:
      "How I drove fitness consistency by engineering a low-friction habit loop that rewards effort and builds visible, immediate momentum.",
  },
  cyclebot: {
    title: "CycleBot: Driving ROI | Bruno Tager",
    description:
      "How I solved a 70% cart abandonment rate by replacing user hesitation with a decisive AI agent that builds buying confidence.",
  },
  ccta: {
    title: "CCTA: High-Trust UX | Bruno Tager",
    description:
      "How I lowered the barrier to mental health care by transforming a cluttered interface into a calm, goal-oriented experience.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = CASE_STUDY_META[slug];

  if (!meta) {
    return {
      title: "Case Study | Bruno Tager",
    };
  }

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://portfolio-brunotager.vercel.app/portfolio/${slug}`,
    },
  };
}

const CASE_STUDIES: Record<string, CaseStudyData> = {
  "comet-ping-pong": {
    name: "Comet Ping Pong",
    subhead: "Operational UX",
    subtitle: "Improve restaurant operations to drive revenue",
    decisionsBeforeIteration: true,
    non_looping_visuals: ["visual_problem"],
    visual_problem: "/images/comet-visual-1.mp4",
    alt_problem: "Animated scene of a chaotic Friday-night pizzeria rush with servers crowded around a fixed POS terminal, a host tangled in phone cords reaching for a tablet, and paper tickets flying in front of a pizza oven",
    custom_outcome_visual: <CometRevenueChart className="mb-10" />,
    problem: {
      paragraphs: [
        "High-volume restaurants break down at 7:30 PM on Friday when the dining room is full, a show is being set up in the back room, and online orders all hit at once.",
        "On paper, Comet Ping Pong wanted to switch from Square to Toast for lower credit card processing rates. The easy move was to copy the existing menu over, plug in new hardware, and walk away.",
        "But working shifts alongside the staff showed that card fees were the smallest part of the problem. During peak service, the existing setup was wasting opportunities for the restaurant to make more money:"
      ],
      list: [
        "Six stationary Square terminals forced servers and bartenders to wait behind each other to run credit cards and close out checks, slowing table turns and bar sales",
        "Online orders came through a separate DoorDash tablet with no POS integration, forcing hosts to enter every ticket by hand and causing order errors",
        "Hosts spent peak hours answering takeout phones and punching in orders instead of greeting and seating guests",
        "Clunky menu modifiers, manual coursing, and messy late-night show tip splits slowed servers down and cost managers hours fixing numbers at close",
        "Marketing, gift cards, and online orders ran on disconnected tools, adding overhead while sending takeout guests straight to high-commission third-party apps"
      ],
      conclusion: [
        "Switching processors alone would have left every one of those problems unresolved. I pitched the owner on using the move to rethink and optimize how the restaurant ran from the front-of-house to the back office."
      ]
    },
    context: {
      items: [
        { label: "Role", value: "Principal Design Consultant" },
        { label: "Context", value: "Restaurant Operations" },
        { label: "Platform", value: "POS, KDS & Online Ordering" },
        { label: "Key Focus", value: "Operational UX & Automation" }
      ],
      constraintsPrompt: "Over six weeks in Fall 2024, I worked directly with the owner, general manager, service managers, executive chef, and 60+ staff to design and roll out the new setup, then stayed on for an additional week to refine it. My pitch to the owner was simple: make more money and improve the guest experience.",
      constraints: [
        "Grow revenue by speeding up floor service and moving takeout off high-commission third-party apps",
        "Save guests money through direct, commission-free online ordering",
        "Support four experiences in one setup: dine-in pizzeria, high-volume takeout and delivery, private events, and late-night concerts",
        "Train 60+ staff across every tech comfort level",
        "Launch without interrupting service"
      ]
    },
    insight: {
      prompt: "Every project starts the same way for me: get direct input from the people doing the work to feel the friction firsthand. When I worked shifts with managers, hosts, and bartenders, nobody asked for more POS features. One host summed up a typical Friday night:",
      list: [
        "\"I have a line at the door, the phone won't stop ringing, and I'm still punching in DoorDash tickets by hand.\""
      ],
      conclusion: [
        "Across the floor, similar friction showed up in every role. Manual order entry burned out the hosts, fixed terminals bottlenecked servers and bartenders, and messy shift rules left managers reconciling close-of-day reports by hand."
      ]
    },
    bet: {
      paragraphs: [
        <span key="comet-bet" className="text-brand-text/80 font-normal">My bet was to design and implement an all-in-one solution that solved each role&apos;s friction: lower credit card rates (owner), automated off-premise orders straight to the kitchen (hosts), tableside ordering and payment (servers), and simple kitchen pacing controls when volume spikes (managers).</span>
      ],
      list: []
    },
    decisionsIntro: "Each of these decisions removed friction mid-rush without adding extra steps for staff or guests.",
    decisions: [
      {
        feature: "Direct online ordering over third-party dependency",
        rationale: "I designed a commission-free online ordering flow from the ground up, organizing categories, pizza customization, and add-ons so ordering direct felt faster and cheaper than opening DoorDash."
      },
      {
        feature: "Two-tap menu architecture over cluttered screens",
        rationale: "I rebuilt the menu with conditional modifiers and smart defaults. Specialty pizzas and draft beers (defaulting to pints with half-pint and pitcher modifiers) dropped to two taps, and coursing gave servers cleaner control over guest pacing."
      },
      {
        feature: "Unified order routing over separate tablets",
        rationale: "I integrated DoorDash and direct online ordering straight into Toast so the team could retire the standalone DoorDash tablet, paired with one-tap host controls to pause or delay incoming orders when the kitchen fell behind."
      },
      {
        feature: "Role-based shift codes over end-of-night fixes",
        rationale: "I created dedicated job codes (To Go, AM/PM Shifts, and Show Bartender) so transitions between dinner service and late-night concerts reconciled cleanly across tip pools and close-of-day reports."
      },
      {
        feature: "Tableside handhelds and shift guides over vendor manuals",
        rationale: "I added five Toast Go handhelds alongside the six fixed stations so servers could take orders and leave payment at the table, backed by short, role-specific shift guides built strictly for high-pressure moments."
      }
    ],
    iteration: {
      paragraphs: [
        "Before going live for guests, I ran shift simulations with managers, servers, and bartenders using real order scenarios like split checks, coursing, pitchers, and custom pies.",
        "I believe building a system is only the start. You have to put it in front of the people using it, try to break it together, and rebuild what fails."
      ],
      visual_inline: "/images/comet-visual-2.jpg",
      alt_inline: "Restaurant managers, servers, and bartenders gathered around a dining table before service testing handheld POS terminals, shift guides, and sample receipts during a pre-launch simulation",
      prompt: "Those sessions caught three problems before launch:",
      list: [
        "Servers accidentally opened duplicate checks on the same table, leading to double-fired pizzas and voids",
        "Specialty pizza modifiers still created unnecessary taps that slowed down servers and the kitchen",
        "Bartenders moving from dinner shifts to late-night concerts had no clean way to separate tips without clocking off the floor"
      ],
      conclusion: [
        "I fixed all three before go-live."
      ],
      secondWave: {
        prompt: "Even after covering every edge case we could think of, the first Friday night exposed two more gaps:",
        list: [
          "Kitchen staff struggled to read the new thermal paper tickets, leading to missed modifiers and slower ticket times",
          "Hosts had to walk away from the door to manage online orders and delays, leaving guests waiting at the door"
        ],
        conclusion: [
          "By Monday morning, I was back on the floor fixing both. Rather than jumping straight to expensive hardware, I ruled out low-cost printer and ticket-formatting fixes first before making the business case to install Kitchen Display System (KDS) screens. At the front door, I gave hosts a dedicated handheld so they could manage online orders and delays from anywhere."
        ]
      }
    },
    outcome: {
      metrics: [
        {
          value: "$554K+",
          label: "Commission-free direct online sales (Oct 2024 to Dec 2026)"
        },
        {
          value: "90.6%",
          label: "Off-premise revenue automated straight to the kitchen"
        },
        {
          value: "+42.1%",
          label: "Higher FOH tip rate on direct orders vs. DoorDash (27/27 months)"
        }
      ],
      intro: "Comet moved to Toast without interrupting service and retired the separate DoorDash tablet by the end of the six-week rollout. Two years after handoff, I audited live Toast data to see how the changes held up over time.",
      fullWidthDetails: [
        <><strong className="font-semibold text-brand-text">$554K+ in commission-free direct online sales since launch.</strong> Built from zero, direct online ordering generated $554,831 from October 2024 through December 2026 and grew +30.9% between 2024 and 2026 (rising from 32.3% to 44.3% of off-premise revenue). That growth outpaced a 14.6% drop in DoorDash sales, helped lift total settled payment volume +6.0%, and brought in higher average checks ($53.83 vs. $44.08 on DoorDash), offsetting upfront hardware costs through saved commissions.</>,
        <><strong className="font-semibold text-brand-text">90.6% of off-premise revenue now runs through automated channels.</strong> Moving from 0% automated on Square to 83.9% at launch and 90.6% in 2026 eliminated manual DoorDash entry and cut order errors.</>,
        <><strong className="font-semibold text-brand-text">Manual host orders dropped 32.7% after launch.</strong> On top of eliminating DoorDash entry at go-live, host-entered takeout volume fell another third between 2024 and 2026 (down 44.4% in host-entered sales), keeping hosts at the door with guests.</>,
        <><strong className="font-semibold text-brand-text">Front-of-house staff earned 42.1% higher tips on direct online orders.</strong> Direct ordering averaged 9.37% in staff tips across 27 straight months compared to 6.59% on DoorDash Takeout, beating DoorDash every single month.</>,
        <><strong className="font-semibold text-brand-text">The kitchen absorbed 8.1% more peak weekend volume after the KDS rollout.</strong> Between 2025 and 2026, Friday and Saturday peak orders grew while average fulfillment time stayed essentially flat at +22 seconds.</>
      ],
      methodologyNote: "Year-over-year percentages compare the same 45-day peak window (Nov 1 to Dec 15 in 2024, 2025, and 2026); cumulative sales and tip consistency cover all 27 months from Oct 2024 through Dec 2026.",
      challengingLabel: "What remained challenging",
      challenging: [
        "Keeping the menu clean required ongoing discipline from managers to add new items with photos, descriptions, and accurate modifiers",
        "Two years after my engagement ended, the data reflected that operational drift: void rates stayed flat through year one (1.54% to 1.61%) but climbed to 3.90% in year two as staff turned over and ad-hoc menu edits built up without ongoing oversight"
      ],
      nextStepsLabel: "What I'd Do Next",
      nextStepsIntro: "Good automation starts with clean operational data. Two years after handoff, the remaining gaps are repetitive tasks an AI assistant could handle in the background while keeping managers in control:",
      nextSteps: [
        <><strong className="font-semibold text-brand-text">Automated menu and void checks with one-tap approval:</strong> Instead of waiting for void rates to hit 3.90% after staff turnover, an AI assistant could catch void spikes, unmapped modifiers, and new items missing photos or descriptions, draft the fix, and send managers a simple alert to approve or dismiss before service starts.</>,
        <><strong className="font-semibold text-brand-text">AI-assisted kitchen pacing with operator override:</strong> Connect live KDS ticket load and historical Friday patterns to predict oven bottlenecks early. Let the system automatically extend online quote times by 5 to 10 minutes once tickets cross a set threshold, while showing the host what changed and letting them override it in one tap.</>,
        <><strong className="font-semibold text-brand-text">Background close-of-day reconciliation across tools:</strong> Use POS sales and shift job codes to run tip pools, prep forecasts, and payroll exports automatically after close, only interrupting a manager when a shift anomaly or missing clock-out needs a human call.</>
      ]
    },
    perspectiveTitle: "How Designing Comet's Operations Shaped My Perspective",
    perspective: {
      paragraphs: [
        "After eight years as a restaurant manager and GM, I already knew how chaotic a packed Friday night feels. Stepping back to look at those operations from the outside was liberating: my job was no longer to absorb the friction on the floor, it was to fix the system for the team. When you remove repetitive work and give people clear control, the staff wins. When the staff wins, the guests and the business win too."
      ],
      list: []
    }
  },
  "codiris": {
    name: "Codiris",
    decisionsBeforeIteration: true,
    visual_problem: "/images/codiris-visual-1.jpg",
    alt_problem: "Editorial illustration of an overwhelmed software team surrounded by tangled cables, flying sticky notes, and critical test-failure alerts",
    subhead: "Agentic UX",
    subtitle: "Designing an agentic workspace where teams build software with AI",
    problem: {
      paragraphs: [
        "Product teams are expected to ship faster with smaller headcounts, yet most AI coding tools trap builders in infinite iteration loops and wasted credits. Jumping straight from a rough prompt to generated code breaks down fast:"
      ],
      list: [
        "Ideas, research, and specs live in scattered tools, so AI starts building with little to no context",
        "Research gets skipped when stakeholders and PMs push for speed over validation",
        "Designers spend more time creating slide decks and artifacts to justify their work than designing products for users",
        "PMs lose visibility across phases and become bottlenecks",
        "Engineers get stuck debugging hallucinated code that missed basic product requirements"
      ],
      conclusion: [
        "Codiris was built as a shared workspace where product teams and AI agents work together to ship products people actually use and love."
      ]
    },
    context: {
      items: [
        { label: "Role", value: "Product Designer & Co-Founder" },
        { label: "Context", value: <>0→1 Early-Stage<br />Startup</> },
        { label: "Platform", value: "Desktop Web Application" },
        { label: "Key Focus", value: "AI Workflows & Interaction Design" }
      ],
      constraintsPrompt: <>On a four-person founding team (our CEO/PM, two engineers, and me as the sole designer), I owned the end-to-end UX, wrote the behavioral system prompts for our specialized AI agents, and worked directly with engineering on every deployment.<br /><br />We shipped v1 to 200 beta users, used their feedback to design a more flexible v2, and built working prototypes before a company pivot in early 2026.</>,
      constraints: []
    },
    insight: {
      prompt: "Watching 200 beta users build in v1 surfaced three clear friction points:",
      list: [
        "Processing took too long, and users trying to switch phases accidentally stopped the agent mid-work",
        "Users ignored the left sidebar to navigate between development phases",
        "Switching phases felt like a reset, forcing users to re-explain earlier decisions to the AI"
      ],
      conclusion: [
        "The missing piece was continuity. Users needed a system that carried project context forward automatically while giving them clear control over when an agent ran and when they stepped in."
      ]
    },
    bet: {
      paragraphs: [
        <span key="codiris-bet" className="text-brand-text/80 font-normal">I designed Codiris as an integrated Product Development Environment (PDE) where specialized AI agents handle research, planning, design systems, and code generation in sequence, pausing at clear human checkpoints before moving to the next phase.</span>
      ],
      list: []
    },
    decisionsIntro: "Each decision balanced agent autonomy with human control so teams could inspect, edit, or reverse AI work without losing momentum.",
    decisions: [
      {
        feature: "Staged agent autonomy with clear sign-off gates",
        rationale: "Each phase agent (Brainstorm, Research, Design, Branding, and Build) generated structured outputs, accepted edits in chat, and waited for an explicit handoff button above the chat (Go to Research, Skip to Build, Go to Design) before passing context forward.",
        visual: (
          <VisualBlock
            src="/images/codiris-market-research.png"
            alt="Codiris Smart Inventory Market Research screen showing structured executive summary, industry breakdown, problem and opportunity framing, and market size projections beside the AI chat panel pausing at explicit No, Skip and Start User Research handoff buttons"
            className="mt-4"
          />
        ),
      },
      {
        feature: "Strict agent harnesses and voice rules over black-box prompts",
        rationale: "Working directly with engineering, I authored the behavioral specs and system prompts for our agents to control tool access, scope, and failure states. Strict JSON handoff contracts prevented downstream agents from inventing unvalidated features or fake revenue numbers, while our voice-first User Interview Agent defined natural spoken pacing, mirrored captions, instant interruption handling, and ethical guardrails.",
        visual: <AgentBehaviorSpecCard className="mt-4" />,
      },
      {
        feature: "Clickable chat checkpoints for instant recovery",
        rationale: "When an agent misunderstood a prompt or headed in the wrong direction, users could click any earlier chat bubble to roll the workspace back to that exact state without losing the rest of their project."
      },
      {
        feature: "Background execution and flexible tabs over ignored sidebars (v2 upgrade)",
        rationale: "In v1, beta users skipped the six-step sidebar, and switching views during long runs killed the agent mid-work. For v2, I moved navigation into horizontal workspace tabs with background execution so users could review agent-generated tasks and browse phases while builds updated live.",
        visual: (
          <VisualBlock
            src="/images/codiris-visual-3.mp4"
            alt="Screen recording showing a prompt sent to the Codiris agent, background processing, and browsing agent-created tasks and build tabs while it loads"
            className="mt-4"
          />
        ),
      },
      {
        feature: "In-workspace help over external documentation",
        rationale: "I added Iris as a lightweight help widget directly inside the workspace so users could get quick answers on how to use Codiris without leaving their active flow to read docs."
      }
    ],
    decisionsConclusion: "",
    iteration: {
      paragraphs: [
        "Codiris v1 launched with a linear six-step sidebar (Brainstorm, Research, Design, Build, Test, Deploy). That structure gave first-time users clear guardrails, then got in their way as soon as real iteration began.",
        "Watching our 200 beta users showed two big behavior gaps: people rarely touched the sidebar to navigate, and when long agent runs pushed them to click into another phase, the system killed the agent's progress. Real building does not move in a straight line. Teams jump from a live build back to brainstorming, check agent tasks mid-flight, and refine scope as new ideas surface.",
        "Working directly with our two engineers, I rebuilt the v2 workspace around a horizontal tab bar (Build, Brainstorm, Tasks, Automations, plus a + button to open phases on demand) with background agent execution. Moving from stacked pages to parallel tabs let teams run multiple workstreams without killing active runs or losing context."
      ],
      visual_inline: "/images/codiris-visual-2.gif",
      alt_inline: "Animated comparison showing Codiris transforming the six linear sidebar categories into the flexible v2 horizontal tab workspace",
      prompt: "",
      list: [],
      conclusion: []
    },
    outcome: {
      intro: "Working in a four-person founding team, I took Codiris from concept to a shipped multi-agent v1 tested by 200 beta users, then translated what broke in v1 into the v2 workspace architecture.",
      fullWidthDetails: [
        <><strong className="font-semibold text-brand-text">Shipped an end-to-end agentic workflow to 200 beta users.</strong> Partnered with two engineers across every deployment to launch multi-phase agents covering brainstorming, market research, feature planning, branding, and live code generation.</>,
        <><strong className="font-semibold text-brand-text">Defined repeatable AI behavior patterns and harnesses.</strong> Standardized how agents asked clarifying questions, paused for human sign-off, spoke in voice interviews, handed off strict JSON context, and supported one-click rollback across phases.</>,
        <><strong className="font-semibold text-brand-text">Architected the v2 non-linear workspace.</strong> Redesigned navigation and background execution based on beta drop-off points so teams could monitor agent work and jump across phases without interrupting active runs.</>
      ],
      challengingLabel: "What remained challenging",
      challenging: [
        "In February 2026, leadership pivoted the company away from a product-led build tool toward foundational research, so v2 was never publicly deployed or tested at scale",
        "The testing agent remained unfinished at the time of the pivot, leaving the final verification loop before deployment incomplete",
        "Holding clean, accurate context across long multi-phase builds still required careful prompting and user correction"
      ],
      nextStepsLabel: "What I'd Do Next",
      nextStepsIntro: "If I were designing v3 from scratch, I would focus on three architectural shifts:",
      nextSteps: [
        <><strong className="font-semibold text-brand-text">Build around one central orchestrator agent:</strong> Instead of siloed phase agents, put a single orchestrator in the chat that holds complete context from brainstorm, research, planning, and design, dispatching specialized sub-agents behind the scenes so the build agent always starts with full context.</>,
        <><strong className="font-semibold text-brand-text">Target product designers first:</strong> Rather than building for every role on day one, nail the workflow for product designers, who get the most immediate leverage from turning research and design systems straight into working builds, then expand from there.</>,
        <><strong className="font-semibold text-brand-text">Add multiplayer mode with proactive cross-role handoffs:</strong> Once single-player agents are reliable, let researchers, PMs, designers, and engineers work in their own phases while the orchestrator flags changes across roles (for example: &ldquo;Research just uncovered X. I updated your respective agent drafts to do Y. Review to approve or edit.&rdquo;).</>
      ]
    },
    perspectiveTitle: "How Designing Codiris Shaped My Perspective",
    perspective: {
      paragraphs: [
        "Building Codiris from zero stripped away any illusion that great products happen overnight or go viral on launch day. Everything worth shipping is a step-by-step process that demands care and attention. It also taught me two hard lessons I carry into every product team: building for multiple personas at once multiplies complexity fast, so it is far better to nail one core user first and expand from there. And no matter how smart the AI is, PM, design, and engineering have to stay on the exact same page, or the whole product falls apart."
      ],
      list: []
    }
  },
  "fit-and-fun": {
    name: "Fit & Fun",
    visual_problem: "/images/fit-and-fun-visual-1.png",
    alt_problem: "Humorous illustration of an out-of-shape Statue of Liberty overlooking New York Harbor, symbolizing the challenge of staying active in adulthood",
    visual_shift: ["/images/fit-and-fun-visual-2-v1.png", "/images/fit-and-fun-visual-2.png"],
    alt_shift: [
      "Fit & Fun v1 workout screen showing a static trainer photo with a single 20-minute countdown timer and hidden steps",
      "Fit & Fun v2 active workout screen showing dual-layer progress rings for total time and current step alongside a persistent upcoming-exercises drawer"
    ],
    visual_decisions_title: ["/images/fit-and-fun-visual-3-v1.png", "/images/fit-and-fun-visual-3.png"],
    alt_decisions_title: [
      "Fit & Fun v1 home screen with a cartoon penguin speech bubble, four bottom navigation tabs, and a Get Started button",
      "Fit & Fun v2 home screen streamlined around a friendly penguin mascot and a single prominent Start Workout action button"
    ],
    visual_decisions_bottom: "/images/fit-and-fun-visual-4.gif",
    alt_decisions_bottom: "Animated Fit & Fun workout completion modal celebrating 15 points, 500 steps, and 35 calories with a Claim Reward action",
    visual_outcome: "/images/fit-and-fun-demo.mp4",
    alt_outcome: "End-to-end mobile demo of Fit & Fun showing quick time, intensity, and body-part selection leading directly into a guided workout",
    subhead: "Behavioral Design",
    subtitle: "Designing Momentum in the Daily Routine",
    problem: {
      paragraphs: [
        "As adults move into their 30s and beyond, staying active is a real challenge. Not because people stop caring about their health, but because most fitness products assume users have consistent time, stable motivation, and a clean routine. In reality, most adults are trying to fit movement into small gaps between work, life, and fatigue.",
        "The primary friction is not finishing a workout. It is starting one. When progress feels invisible, effort feels pointless. When effort feels pointless, consistency collapses. Fit & Fun was built to solve this by making effort visible immediately."
      ],
      list: [],
      conclusion: []
    },
    context: {
      items: [
        { label: "Role", value: "Product Designer" },
        { label: "Context", value: "Mobile Fitness" },
        { label: "Platform", value: "Mobile App" },
        { label: "Key Focus", value: "Behavioral Design & Gamification" }
      ],
      constraintsPrompt: <>I evolved Fit & Fun from a Figma prototype into a production-ready environment using Antigravity. This allowed me to test real interaction, motion, and state beyond static frames.<br /><br /><strong className="font-semibold text-brand-text">Product Goals:</strong></>,
      constraints: [
        "Prioritize \"Time-to-Start\" over workout duration.",
        "Build for variable motivation levels instead of assuming a clean routine.",
        "Ensure progress is visible within seconds of opening the app.",
        "Eliminate performance guilt to protect long-term retention."
      ]
    },
    insight: {
      prompt: "What users described was a persistent trust gap. They didn't want more pressure; they wanted reassurance that showing up counted.",
      list: [
        "\"I lose momentum between workouts.\"",
        "\"I feel guilty every time I miss a day.\"",
        "\"I don't feel rewarded for the effort I actually put in.\""
      ],
      conclusion: []
    },
    bet: {
      paragraphs: [
        "Most fitness products demand intensity before they earn trust.",
        <span key="bet-span" className="text-brand-text/80 font-normal">I bet that by reducing Time-to-start and making progress instantly visible, users will work out more.</span>
      ],
      list: []
    },
    iteration: {
      paragraphs: [
        "The Figma prototype proved that a friendly, character-driven experience could lower the barrier to entry. However, moving the design into a production-ready environment revealed what static prototypes don't:"
      ],
      prompt: "",
      list: [
        "Hidden steps create unnecessary friction before a workout.",
        "Single timers make short sessions feel artificially long.",
        "Feedback loops are too delayed to affect the user’s state."
      ],
      conclusion: [
        "The rebuild prioritizes momentum."
      ]
    },
    shift: {
      paragraphs: [
        "The transition to v2 was a shift from designing screens to designing behavior. Instead of asking if the UI looked correct, the primary design question became:",
        <strong key="shift-q" className="font-semibold text-brand-text">Does this reduce friction the moment a user decides to start?</strong>,
        "I changed my priorities to reflect this:"
      ],
      list: [
        <><strong className="font-semibold text-brand-text">Clarity over features.</strong> Every element that didn&apos;t help a user start was removed.</>,
        <><strong className="font-semibold text-brand-text">State over static screens.</strong> I designed for the fluid transition between rest and effort.</>,
        <><strong className="font-semibold text-brand-text">Feedback tied to effort.</strong> Rewards were linked to the act of doing, not just the final outcome.</>
      ]
    },
    decisions: [
      {
        feature: "Singular primary action",
        rationale: "The home screen is intentionally constrained to one clear action: Start Workout. I avoided feeds, dashboards, and competing choices to ensure the interface is clear and decisive."
      },
      {
        feature: "Selection as a gentle constraint",
        rationale: "Users choose time, intensity, and focus. This reduces choice overload while keeping the user moving forward."
      },
      {
        feature: "Dual-layer progress",
        rationale: "Real-time feedback shows both current step time and total workout time. This reduces the mental load of a session."
      },
      {
        feature: "Persistent step visibility",
        rationale: "Current and upcoming steps remain visible in a persistent bottom sheet, eliminating uncertainty during the workout."
      },
      {
        feature: "Journey-based growth",
        rationale: "Levels are represented as a forward-filling path. I replaced leaderboards and streaks with a sense of personal growth to eliminate performance guilt."
      }
    ],
    decisionsConclusion: "",
    outcome: {
      intro: "The rebuild made Fit & Fun lighter, clearer, and more motivating to use.",
      improvedLabel: "Performance Gains",
      improved: [
        <><strong className="font-semibold text-brand-text">Removed Friction.</strong> Minimal user hesitation from opening the app to starting a workout.</>,
        <><strong className="font-semibold text-brand-text">Visible Progress.</strong> Users felt the impact of effort in real-time.</>,
        <><strong className="font-semibold text-brand-text">Consistency without Pressure.</strong> High retention through personal growth.</>
      ],
      challengingLabel: "The Next Optimization",
      challenging: [
        <><strong className="font-semibold text-brand-text">Adaptive Personalization.</strong> Tailoring suggestions based on real behavior patterns.</>,
        <><strong className="font-semibold text-brand-text">Supportive Notifications.</strong> Using calm reinforcement to protect the routine.</>,
        <><strong className="font-semibold text-brand-text">Reward Scaling.</strong> Ensuring the gamification stays meaningful over months.</>
      ]
    },
    perspectiveTitle: "How Fit & Fun Shaped My Perspective",
    perspective: {
      paragraphs: [
        "Consistency is not a motivation problem; it is a design problem. People drop off because products introduce friction, ambiguity, or pressure at the wrong moments. If a product asks for consistency, it must earn it by removing every barrier to start. This is the athlete mindset: you don't win with a single intense effort; you win by showing up every day."
      ],
      list: []
    }
  },
  "cyclebot": {
    name: "CycleBot",
    visual_problem: "/images/cyclebot-visual-1.png",
    alt_problem: "Overwhelmed shopper standing among rows of bicycles holding up a blank smartphone screen, illustrating online buying hesitation",
    visual_iteration: ["/images/cyclebot-visual-2-v1.png", "/images/cyclebot-visual-2.png"],
    alt_iteration: [
      "CycleBot v1 open-ended chat interface asking the shopper free-form questions with an unconstrained text input",
      "CycleBot v2 guided four-option selection flow letting shoppers tap riding goal and budget ranges with zero typing friction"
    ],
    visual_decisions_title: ["/images/cyclebot-visual-3-v1.png", "/images/cyclebot-visual-3.png"],
    alt_decisions_title: [
      "CycleBot v1 dense product recommendation card showing a single bike photograph and price without comparative reasoning",
      "CycleBot v2 transparent recommendation list presenting three top-rated racing bikes with tailored explanations and verified review scores"
    ],
    visual_outcome: "/images/cyclebot-demo.mp4",
    alt_outcome: "Mobile walkthrough of CycleBot guiding a shopper from riding preferences through tailored bike recommendations to streamlined guest checkout",
    subhead: "Driving ROI",
    subtitle: "Optimizing the Path to High-Value Purchase",
    problem: {
      paragraphs: [
        "Cyclelab was losing users at the exact moments that mattered most:"
      ],
      list: [
        "50% of users dropped off while browsing.",
        "70% of those who reached checkout abandoned their carts."
      ],
      conclusion: [
        "This was a trust problem. Buying a bike is expensive, technical, and personal. Without the expert guidance expected in-store, online users felt overwhelmed by options and lacked the confidence to choose the right product. The business impact was clear: if users didn’t trust their decision, they didn’t make a purchase."
      ]
    },
    context: {
      items: [
        { label: "Role", value: "Product Designer" },
        { label: "Context", value: "AI for e-Commerce" },
        { label: "Platform", value: "Mobile Web" },
        { label: "Key Focus", value: "Driving ROI & E-Commerce Design" }
      ],
      constraintsPrompt: <>This project started from a real business signal: people were browsing but not buying. I transformed the experience from a traditional e-commerce website into a mobile-first AI assistant designed to build trust.<br /><br /><strong className="font-semibold text-brand-text">Product Goals:</strong></>,
      constraints: [
        "Help users identify the right bike without feeling overwhelmed.",
        "Replicate real-life expert guidance in an online environment.",
        "Explain the logic behind recommendations to build trust.",
        "Remove friction points during the buying process."
      ]
    },
    insight: {
      prompt: "Users didn’t ask for better UX or technical certainty. They asked for support. They needed Cyclebot to have their back and help them think through a large, complex purchase.",
      list: [
        "“I’m not sure this is the right bike for me.”",
        "“I wish I could talk to someone who knows bikes.”",
        "“I don’t want to make a mistake at this price.”"
      ],
      conclusion: []
    },
    bet: {
      paragraphs: [
        "Trust, not persuasion, is the key for high-ticket purchases.",
        <span key="bet-span" className="text-brand-text/80 font-normal">I bet that by replicating real-life expert guidance and making sound recommendations, I will reverse the browsing drop-off and recover abandoned carts.</span>
      ],
      list: []
    },
    iteration: {
      paragraphs: [
        "The first iteration used an open conversational model where users could type anything. Testing revealed that this created high cognitive load. Without clear boundaries, users were unsure what information the expert needed to make a recommendation, which stalled momentum.",
        "I shifted the experience into a structured specs picking process with four options per question. By narrowing the focus, the product moved from an ambiguous chat into a decisive system that builds the confidence required for a high-value purchase."
      ],
      prompt: "",
      list: [],
      conclusion: []
    },
    shift: {
      paragraphs: [
        "Early designs focused on recommendation accuracy. Later designs focused on building trust. I realized that the value wasn't in finding the \"one\" perfect bike, but in helping the user understand why a selection fit their needs.",
        "I changed my priorities to reflect this:"
      ],
      list: [
        <><strong className="font-semibold text-brand-text">Reasoning over perfection.</strong> Three good recommendations with clear reasons are more valuable than one perfect recommendation.</>,
        <><strong className="font-semibold text-brand-text">Context over information.</strong> I focused on how the advice was delivered, not just the data points.</>,
        <><strong className="font-semibold text-brand-text">Support over speed.</strong> I prioritized helping the user feel safe in their choice over rushing them to the checkout.</>
      ]
    },
    decisionsIntro: "",
    decisions: [
      {
        feature: "Transparent recommendation logic",
        rationale: "I made sure users could see why a bike was suggested by integrating customer reviews and linking features to their specific needs."
      },
      {
        feature: "Structured Choice over Open Dialogue",
        rationale: "I replaced the open-text input with a four-option specs picking process. This removed the friction of the blank slate and accelerated the journey toward a confident purchase decision."
      },
      {
        feature: "Guest checkout as the default",
        rationale: "I removed account creation from the purchasing flow to eliminate unnecessary friction."
      },
      {
        feature: "Data-driven iteration",
        rationale: "I used prioritized problem logs from every user test to make sure each design update solved a specific friction point."
      },
      {
        feature: "Progressive disclosure of interactive features",
        rationale: "Advanced options like camera measurements were introduced only when they became relevant to the user."
      }
    ],
    decisionsConclusion: "",
    outcome: {
      intro: "The final prototype transformed the shopping experience from standard website browsing into an active, confident purchase.",
      improvedLabel: "Performance Gains",
      improved: [
        <><strong className="font-semibold text-brand-text">Higher Role Clarity.</strong> Users understood Cyclebot’s value immediately.</>,
        <><strong className="font-semibold text-brand-text">Natural Engagement.</strong> Conversations felt like expert guidance.</>,
        <><strong className="font-semibold text-brand-text">Removed Purchasing Friction.</strong> Smoother transition through the checkout flow.</>
      ],
      challengingLabel: "The Next Optimization",
      challenging: [
        <><strong className="font-semibold text-brand-text">Comparative Analysis.</strong> Helping users compare top options side-by-side.</>,
        <><strong className="font-semibold text-brand-text">Session Persistence.</strong> Supporting users who want to pause and return later.</>,
        <><strong className="font-semibold text-brand-text">Post-Purchase Trust.</strong> Extending the guidance into assembly and fit.</>
      ]
    },
    perspectiveTitle: "How Cyclebot Shaped My Perspective",
    perspective: {
      paragraphs: [
        "Conversion is not driven by pressure; it is driven by trust. Users don’t abandon because they are indecisive. They abandon because they don't feel safe committing to a high-stakes purchase. This project reinforced that my role is to design for better decisions, not just faster ones. This is the athlete mindset: you don't win by rushing the shot; you win by setting up the play so the team can execute with total confidence."
      ],
      list: []
    }
  },
  "ccta": {
    name: "CCTA",
    visual_problem: "/images/ccta-visual-1.jpg",
    alt_problem: "Anxious visitor holding their head in front of a laptop displaying a cluttered mental health website filled with overlapping popups and error messages",
    visual_iteration_title: "/images/ccta-visual-2.jpg",
    alt_iteration_title: "Redesigned CCTA homepage hero featuring warm stacked-stone sunrise imagery, clear navigation, and a calm Guiding You Through Life's Journey message",
    visual_decisions_title: "/images/ccta-visual-3.jpg",
    alt_decisions_title: "Redesigned CCTA services section organizing clinical offerings into clean, high-contrast scannable cards",
    visual_decisions_bottom: "/images/ccta-visual-4.jpg",
    alt_decisions_bottom: "Redesigned CCTA Who We Are section showcasing equal-sized clinician portrait cards in a calm horizontal layout with a Meet Our Team button",
    subhead: "High-Trust UX",
    subtitle: "Scaling Acquisition Through Clinical Trust",
    problem: {
      paragraphs: [
        "CCTA’s website was a barrier to the practice’s growth. Despite offering high-quality clinical services, the digital experience failed to communicate trust, clarity, or ease of access.",
        "The friction was immediate:"
      ],
      list: [
        <><strong className="font-semibold text-brand-text">Cluttered Hero Space.</strong> The homepage carousel consumed prime space without explaining services.</>,
        <><strong className="font-semibold text-brand-text">Accessibility Failures.</strong> Low contrast text reduced readability and accessibility.</>,
        <><strong className="font-semibold text-brand-text">Unscannable Layout.</strong> Large blocks of centered copy were difficult to scan and digest.</>,
        <><strong className="font-semibold text-brand-text">Tone Misalignment.</strong> Dark overlays and generic imagery created a somber, heavy atmosphere that increased user anxiety.</>,
        <><strong className="font-semibold text-brand-text">Broken Inquiry Paths.</strong> Visitors couldn’t quickly find how to get started, leading to missed inquiries and unbooked clinicians.</>
      ],
      conclusion: [
        <>For a mental health practice, a confusing interface is more than a design flaw; <strong className="font-semibold text-brand-text">it was an obstacle for people who were just looking for help and support.</strong></>
      ]
    },
    context: {
      items: [
        { label: "Role", value: "Principal Consultant" },
        { label: "Context", value: "Mental Health Clinic Redesign" },
        { label: "Platform", value: "Responsive Web" },
        { label: "Key Focus", value: "High-Trust UX & User Acquisition" }
      ],
      constraintsPrompt: <>CCTA’s business goal was clear: increase qualified inbound leads and keep clinicians fully booked. My role was to redesign the site to support that goal while respecting the emotional context of people seeking therapy. I focused on building authority while respecting the sensitive emotional state of people seeking therapy.<br /><br /><strong className="font-semibold text-brand-text">Product Goals:</strong></>,
      constraints: [
        "Establish clinical authority without sacrificing warmth.",
        "Design for high-anxiety users who need immediate clarity.",
        "Optimize accessibility so the site is inclusive and usable for everyone.",
        "Streamline the path from first visit to booked inquiry."
      ]
    },
    insight: {
      prompt: "Visitors seeking therapy are often in a state of high anxiety or uncertainty. They don’t need a heavy, information-dense interface; they need to feel calm, oriented, and supported within the first few seconds.",
      list: [
        "“I’m overwhelmed and I just need to know if they can help me.”",
        "“The site feels heavy and dark; it makes me feel more anxious.”",
        "“I can’t tell which therapist is right for my specific needs.”"
      ],
      conclusion: [
        "The issue was not a lack of information. It was cognitive overload at the exact moment a user needed a clear path forward."
      ]
    },
    bet: {
      paragraphs: [
        "In mental health, trust is the product and clarity is the strategy.",
        <span key="bet-span" className="text-brand-text/80 font-normal">I bet that by replacing emotional friction with professional warmth and simplified navigation, I will increase the volume of qualified inbound leads and maximize clinician booking rates.</span>
      ],
      list: []
    },
    iteration: {
      paragraphs: [
        "The most impactful change was removing the homepage carousel and replacing it with a single, calming hero section. This clarified CCTA’s value proposition and set a professional tone immediately.",
        "From there, iteration focused on clarity over density. I restructured service categories into accessible cards, improved visual contrast, and realigned text for better scanability. Each round of feedback reinforced the same direction: if the user has to work to find the information, they will leave before they ever reach out."
      ],
      prompt: "",
      list: [],
      conclusion: []
    },
    shift: {
      paragraphs: [
        "The shift for CCTA was not about aesthetics. It was a strategic pivot in how we treated the visitor’s journey. Instead of asking how to showcase everything the practice offered, I asked: “What does a person in distress need to feel before they are ready to reach out?”",
        "This reframing prioritized:"
      ],
      list: [
        <><strong className="font-semibold text-brand-text">Guidance over decoration.</strong> Every visual element had to serve a functional purpose in building trust.</>,
        <><strong className="font-semibold text-brand-text">Confidence over cleverness.</strong> I chose clear, direct navigation labels over “creative” headings.</>,
        <><strong className="font-semibold text-brand-text">Calm over heaviness.</strong> I moved the system toward a light, breathable UI to reduce the user&apos;s mental load.</>
      ]
    },
    decisionsIntro: "",
    decisions: [
      {
        feature: "Focused hero section",
        rationale: "I replaced the rotating carousel with a single, calming message that aligned with the practice’s therapeutic tone."
      },
      {
        feature: "Accessible service architecture",
        rationale: "I restructured the services provided into scannable cards with improved contrast to ensure information was easy to digest and inclusive."
      },
      {
        feature: "Emotionally-driven navigation",
        rationale: "I reorganized the menu into a logical story: How It Works, How We Can Help, Who We Are, and Get Started."
      },
      {
        feature: "Unified “Visual Calm” system",
        rationale: "I established a consistent light background with a refined primary blue to eliminate the somber tone of the previous site."
      },
      {
        feature: "Equitable clinician representation",
        rationale: "I introduced a horizontally scrollable section to showcase all practitioners without hierarchy, humanizing the brand while maintaining a professional feel."
      }
    ],
    decisionsConclusion: "",
    outcome: {
      intro: "The redesign established a high-trust starting point for anyone seeking help.",
      improvedLabel: "Performance Gains",
      improved: [
        <><strong className="font-semibold text-brand-text">Immediate Role Clarity.</strong> Users understand the service offerings within seconds.</>,
        <><strong className="font-semibold text-brand-text">Optimized Inquiry Flow.</strong> Clearer calls-to-action led to more direct inquiries.</>,
        <><strong className="font-semibold text-brand-text">Improved Accessibility.</strong> Reached WCAG standards for contrast and scanability.</>
      ],
      challengingLabel: "The Next Optimization",
      challenging: [
        <><strong className="font-semibold text-brand-text">Direct Usability Testing.</strong> Run short usability sessions with prospective clients to refine the flow.</>,
        <><strong className="font-semibold text-brand-text">Conversion Tracking.</strong> Measure homepage-to-contact conversion to identify remaining friction.</>,
        <><strong className="font-semibold text-brand-text">Agency Handoff.</strong> Coordinate the agency handoff to protect the design&apos;s integrity and emotional tone.</>
      ]
    },
    perspectiveTitle: "How CCTA Shaped My Perspective",
    perspective: {
      paragraphs: [
        "In mental health, design directly affects the path to care. Small choices in layout, tone, and structure can either lower the barrier to care or quietly open the door. This project reinforced that when trust is the product, clarity must be the strategy. This is the athlete mindset: you win by clearing the hurdles before the user even reaches them. By removing friction and providing a clear path, the user finds help and the business achieves its goals."
      ],
      list: []
    }
  }
};

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = CASE_STUDIES[slug as string];
  
  if (!data) return notFound();

  const hasShift = Boolean(
    data.shift &&
      ((data.shift.paragraphs && data.shift.paragraphs.length > 0) ||
        (data.shift.list && data.shift.list.length > 0) ||
        data.visual_shift)
  );

  const iterationBlock = (
    <>
      {/* Iteration That Mattered */}
      <section className="w-full">
        <h2 className="mb-6 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">Iteration That Mattered</h2>
        {/* Visual Container: Iteration Title */}
        <VisualBlock contained={data.contained_visuals?.includes('visual_iteration_title')} src={data.visual_iteration_title} alt={data.alt_iteration_title || `${data.name} iteration intro visual`} className="mb-8" />
        <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4 mb-6">
          {data.iteration.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {data.iteration.visual_inline && (
          <VisualBlock src={data.iteration.visual_inline} alt={data.iteration.alt_inline || `${data.name} iteration visual`} className="mb-8" />
        )}
        {data.iteration.prompt && (
           <p className="text-[16px] leading-[24px] text-brand-text/80 mb-4">{data.iteration.prompt}</p>
        )}
        {data.iteration.list && data.iteration.list.length > 0 && (
          <ul className="mb-6 list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
            {data.iteration.list.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        )}
        {data.iteration.conclusion && data.iteration.conclusion.length > 0 && (
          <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
            {data.iteration.conclusion.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
        {data.iteration.secondWave && (
          <div className="mt-8">
            {data.iteration.secondWave.prompt && (
              <p className="text-[16px] leading-[24px] text-brand-text/80 mb-4">{data.iteration.secondWave.prompt}</p>
            )}
            {data.iteration.secondWave.list && data.iteration.secondWave.list.length > 0 && (
              <ul className="mb-6 list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
                {data.iteration.secondWave.list.map((it, i) => <li key={i}>{it}</li>)}
              </ul>
            )}
            {data.iteration.secondWave.conclusion && data.iteration.secondWave.conclusion.length > 0 && (
              <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
                {data.iteration.secondWave.conclusion.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Visual Container: Iteration */}
      <VisualBlock contained={data.contained_visuals?.includes('visual_iteration')} src={data.visual_iteration} alt={data.alt_iteration || `${data.name} iteration visual`} />
    </>
  );

  const decisionsBlock = (
    <>
      {/* Key Design Decisions */}
      <section className="w-full">
        <h2 className="mb-10 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">Key Design Decisions</h2>
        {/* Visual Container: Decisions Title */}
        <VisualBlock contained={data.contained_visuals?.includes('visual_decisions_title')} src={data.visual_decisions_title} alt={data.alt_decisions_title || `${data.name} decisions intro visual`} className="mb-10" />
        {data.decisionsIntro && (
          <p className="text-[16px] leading-[24px] text-brand-text/80 mb-10">{data.decisionsIntro}</p>
        )}
        <div className="grid grid-cols-1 gap-10">
          {data.decisions?.map((decision, i: number) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex gap-6 items-start">
                <div aria-hidden="true" className="font-bold text-brand-accent-dark shrink-0 text-xl font-mono pt-1">{(i + 1).toString().padStart(2, '0')}</div>
                <div className="flex flex-col gap-2 flex-1 min-w-0">
                  <h3 className="text-[20px] font-semibold text-brand-text">{decision.feature}</h3>
                  <p className="text-[16px] leading-[24px] text-brand-text/80">{decision.rationale}</p>
                </div>
              </div>
              {decision.visual && <div className="w-full">{decision.visual}</div>}
            </div>
          ))}
        </div>
        {data.decisionsConclusion && (
          <p className="text-[16px] leading-[24px] text-brand-text/80 mt-10 font-medium">
            {data.decisionsConclusion}
          </p>
        )}
      </section>

      {/* Visual Container: Decisions Bottom */}
      <VisualBlock contained={data.contained_visuals?.includes('visual_decisions_bottom')} src={data.visual_decisions_bottom} alt={data.alt_decisions_bottom || `${data.name} decisions conclusion visual`} />
    </>
  );

  return (
    <main id="main-content" className="flex flex-col items-center px-6 md:px-12 pt-32 pb-24 max-w-[800px] mx-auto w-full">
      {/* Hero block */}
      <section className="w-full mb-16 md:mb-24 text-center">
        <h1 className={data.subtitle ? "mb-4" : "mb-6"}>
          <span className="block text-brand-accent-dark text-[20px] leading-[28px] font-semibold tracking-wide uppercase mb-6">
            {data.name}
            <span className="sr-only">: </span>
          </span>
          {data.subhead}
        </h1>
        {data.subtitle && <p className="text-[20px] md:text-[24px] font-medium leading-[32px] text-brand-text/70 mb-6 max-w-2xl mx-auto">{data.subtitle}</p>}
      </section>

      {/* Main Content constraints - using proper width like Homepage */}
      <div className="w-full flex flex-col items-start gap-12">

        {/* The Problem */}
        <section className="w-full">
          <h2 className="mb-6 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">The Problem</h2>

          {/* Visual Container: Problem */}
          <VisualBlock
            contained={data.contained_visuals?.includes('visual_problem')}
            loop={!data.non_looping_visuals?.includes('visual_problem')}
            src={data.visual_problem}
            alt={data.alt_problem || `${data.name} problem visual`}
            className="mb-8"
          />

          <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
            {data.problem.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {data.problem.list && data.problem.list.length > 0 && (
            <ul className="mt-6 mb-6 list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
              {data.problem.list.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          )}
          <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
            {data.problem.conclusion?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {data.visual_problem_bottom && (
            <VisualBlock contained={data.contained_visuals?.includes('visual_problem_bottom')} src={data.visual_problem_bottom} alt={data.alt_problem_bottom || `${data.name} problem visual`} className="mt-8" />
          )}
        </section>

        {/* Context Grid */}
        <section className="w-full border-t border-b border-border-light py-6">
          <h2 className="mb-6 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">Context</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4 w-full lg:grid-cols-4">
            {data.context.items?.map((item, i) => (
              <div key={i}>
                <div className="text-sm font-semibold text-brand-text/65 uppercase tracking-widest mb-2">{item.label}</div>
                <div className="font-medium text-brand-text">{item.value}</div>
              </div>
            ))}
          </div>
          {data.context.constraintsPrompt && (
            <p className="text-[16px] leading-[24px] text-brand-text/80 mt-8 mb-0">{data.context.constraintsPrompt}</p>
          )}
          {data.context.constraints && data.context.constraints.length > 0 && (
            <ul className="list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80 mt-4">
              {data.context.constraints.map((c: string, i: number) => <li key={i}>{c}</li>)}
            </ul>
          )}
        </section>



        {/* Insight */}
        <section className="w-full">
          <h2 className="mb-6 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">Insight</h2>
          {data.insight.prompt && (
            <p className="text-[16px] leading-[24px] text-brand-text/80 mb-4">{data.insight.prompt}</p>
          )}
          {data.insight.list && data.insight.list.length > 0 && (
            <ul className="mb-6 list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
              {data.insight.list.map((it: string, i: number) => <li key={i}>{it}</li>)}
            </ul>
          )}
          <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
            {data.insight.conclusion?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

        {/* The Bet */}
        <section className="w-full bg-brand-accent/5 p-8 md:p-12 rounded-[16px] border border-brand-accent/20">
          <h2 className="mb-6 text-brand-accent-dark text-xl leading-7 font-semibold">The Bet</h2>
          <div className={`text-[18px] md:text-[20px] leading-[28px] md:leading-[30px] text-brand-text font-medium flex flex-col gap-4 ${data.bet.list && data.bet.list.length > 0 ? "mb-6" : ""}`}>
            {data.bet.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {data.bet.list && data.bet.list.length > 0 && (
            <ul className="list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
              {data.bet.list.map((c: string, i: number) => <li key={i}>{c}</li>)}
            </ul>
          )}
        </section>

        {data.decisionsBeforeIteration ? decisionsBlock : iterationBlock}

        {/* The Shift in Thinking */}
        {hasShift && data.shift && (
          <section className="w-full mt-4">
            <h2 className="mb-6 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">The Shift in Thinking</h2>
            {/* Visual Container: Shift */}
            <VisualBlock contained={data.contained_visuals?.includes('visual_shift')} src={data.visual_shift} alt={data.alt_shift || `${data.name} shift visual`} className="mb-8" />
            <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4">
              {data.shift.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {data.shift.list && data.shift.list.length > 0 && (
              <ul className="mt-4 list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
                {data.shift.list.map((it, i) => <li key={i}>{it}</li>)}
              </ul>
            )}
          </section>
        )}

        {data.decisionsBeforeIteration ? iterationBlock : decisionsBlock}

        {/* Outcome */}
        <section className="w-full pt-12">
           <h2 className="text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text mb-6">Outcome</h2>

           {data.outcome.metrics && data.outcome.metrics.length > 0 && (
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-8 gap-x-6 w-full border-t border-b border-border-light py-6 mb-8">
               {data.outcome.metrics.map((m, i) => (
                 <div key={i}>
                   <div className="text-[28px] md:text-[32px] leading-[36px] md:leading-[40px] font-semibold text-brand-text mb-2">
                     {m.value}
                   </div>
                   <div className="text-[14px] leading-[20px] text-brand-text/75 font-medium">
                     {m.label}
                   </div>
                 </div>
               ))}
             </div>
           )}

           <p className="text-[16px] leading-[24px] text-brand-text/80 mb-6">{data.outcome.intro}</p>

           {data.outcome.fullWidthDetails && data.outcome.fullWidthDetails.length > 0 && (
             <ul className="space-y-4 mb-6">
               {data.outcome.fullWidthDetails.map((item, i) => (
                 <li key={i} className="flex items-start gap-4">
                   <span aria-hidden="true" className="text-brand-accent-dark mt-1">✓</span>
                   <span className="text-[16px] leading-[24px] text-brand-text/80">{item}</span>
                 </li>
               ))}
             </ul>
           )}

           {data.outcome.methodologyNote && (
             <p className="text-[14px] leading-[22px] text-brand-text/65 mb-8">
               {data.outcome.methodologyNote}
             </p>
           )}

           {/* Visual Container: Outcome */}
           {data.custom_outcome_visual ? (
             data.custom_outcome_visual
           ) : (
             <VisualBlock contained={data.contained_visuals?.includes('visual_outcome')} src={data.visual_outcome} alt={data.alt_outcome || `${data.name} outcome visual`} className="mb-10" />
           )}
           
           {data.outcome.improved && data.outcome.improved.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                  <h3 className="mb-6 font-semibold text-[20px]">{data.outcome.improvedLabel || "What improved"}</h3>
                  <ul className="space-y-4">
                    {data.outcome.improved.map((item, i) => (
                     <li key={i} className="flex items-start gap-4">
                       <span aria-hidden="true" className="text-brand-accent-dark mt-1">✓</span>
                       <span className="text-[16px] leading-[24px] text-brand-text/80">{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
               <div>
                  <h3 className="mb-6 font-semibold text-[20px]">{data.outcome.challengingLabel || "What remained challenging"}</h3>
                  <ul className="space-y-4">
                    {data.outcome.challenging?.map((item, i) => (
                     <li key={i} className="flex items-start gap-4">
                       <span aria-hidden="true" className="text-brand-text/50 mt-1 text-[12px]">◆</span>
                       <span className="text-[16px] leading-[24px] text-brand-text/80">{item}</span>
                     </li>
                   ))}
                 </ul>
               </div>
             </div>
           ) : (
             <div className="flex flex-col gap-12">
               {data.outcome.challenging && data.outcome.challenging.length > 0 && (
                 <div>
                   <h3 className="mb-6 font-semibold text-[20px]">{data.outcome.challengingLabel || "What remained challenging"}</h3>
                   <ul className="space-y-4">
                     {data.outcome.challenging.map((item, i) => (
                       <li key={i} className="flex items-start gap-4">
                         <span aria-hidden="true" className="text-brand-text/50 mt-1 text-[12px]">◆</span>
                         <span className="text-[16px] leading-[24px] text-brand-text/80">{item}</span>
                       </li>
                     ))}
                   </ul>
                 </div>
               )}

               {data.outcome.nextSteps && data.outcome.nextSteps.length > 0 && (
                 <div>
                   <h3 className="mb-4 font-semibold text-[20px]">{data.outcome.nextStepsLabel || "What I'd Do Next"}</h3>
                   {data.outcome.nextStepsIntro && (
                     <p className="text-[16px] leading-[24px] text-brand-text/80 mb-4">
                       {data.outcome.nextStepsIntro}
                     </p>
                   )}
                   <ul className="list-outside list-disc pl-6 space-y-3 text-[16px] leading-[24px] text-brand-text/80">
                     {data.outcome.nextSteps.map((item, i) => (
                       <li key={i}>{item}</li>
                     ))}
                   </ul>
                 </div>
               )}
             </div>
           )}
        </section>


        {/* How Designing [Name] Shaped My Perspective */}
        <section className="w-full bg-brand-bg border border-border-light rounded-[16px] p-8 md:p-12 mb-12">
          <h2 className="mb-8 text-[21px] max-[390px]:text-[19px] sm:text-2xl md:text-[32px] tracking-tight sm:tracking-normal font-semibold text-brand-text">{data.perspectiveTitle || "Reflection"}</h2>
          <div className="text-[16px] leading-[24px] text-brand-text/80 flex flex-col gap-4 mb-8">
            {data.perspective.paragraphs?.map((p: string, i: number) => <p key={i}>{p}</p>)}
          </div>
          {data.perspective.list && data.perspective.list.length > 0 && (
            <ul className="list-outside list-disc pl-6 space-y-2 text-[16px] leading-[24px] text-brand-text/80">
              {data.perspective.list.map((item: string, i: number) => <li key={i}>{item}</li>)}
            </ul>
          )}
          {data.perspective.conclusion && data.perspective.conclusion.length > 0 && (
            <div className="text-[16px] leading-[24px] text-brand-text mt-6 font-medium">
              {data.perspective.conclusion.map((p: string, i: number) => <p key={i}>{p}</p>)}
            </div>
          )}
        </section>
        
      </div>

      {/* Back to Home CTA */}
      <section className="w-full pt-16 text-center">
         <Link href="/#work" className="group inline-flex items-center gap-2 px-2 py-1 rounded text-brand-text/70 hover:text-brand-accent-dark transition-colors font-medium">
            <span aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-x-1">←</span> Back to all work
         </Link>
      </section>
    </main>
  );
}
