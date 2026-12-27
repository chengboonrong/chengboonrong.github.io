// Everything the site says lives here. Every claim traces to the CV (28 Oct 2026, with the Nexstream end date from the owner) or a repo.
// House style: no em or en dashes in visible text.

export const site = {
  url: "https://chengboonrong.github.io",
  name: "Chris Cheng",
  legalName: "Boon Rong Cheng",
  roles: ["Software Engineer", "Creative Developer"],
  headline: "Engineering the Unexpected.",
  intro:
    "I design and build intelligent software, scalable applications, and immersive digital experiences, transforming ambitious ideas into working products.",
  description:
    "Chris Cheng is a senior software engineer in Kuala Lumpur, building full-stack, mobile, AI and real-time 3D software. Open to remote and contract work.",
  email: "chengchris8715@gmail.com",
  github: "https://github.com/chengboonrong",
  linkedin: "https://www.linkedin.com/in/toshio97/",
  resume: "/Chris-Cheng-Resume.pdf",
  location: "Kuala Lumpur, Malaysia (UTC+8)",
};

export const about = {
  title: "I like the hard part.",
  paragraphs: [
    "I build things that should not work in a browser, such as a whole city you can drive through. The habit is the same at work: measure the real problem, own the result, and keep the design simple.",
  ],
  facts: [{ value: "6+", label: "years shipping production software" }],
};

export type Role = {
  company: string;
  title: string;
  period: string;
  place: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "RJGF Global",
    title: "Senior Software Engineer (Architecture Track)",
    period: "Aug 2026 - Present",
    place: "Greater Kuala Lumpur",
    points: [
      "Delivered plant performance and KPI features for a solar energy operations platform across backend services, web dashboards and mobile, with Playwright end-to-end coverage.",
      "Built tag-driven mobile release pipelines in GitHub Actions, including signed Android releases, iOS packaging and signing, and ARM64 Android emulator smoke tests.",
      "Designed change-aware CI gates with parallel E2E tests, type checking, linting, and production promotion guarded by automated tests and rollback.",
      "Documented architecture decisions and message-queue flows, and introduced a specification-driven AI-agent workflow for engineering delivery.",
    ],
  },
  {
    company: "Nexstream Sdn Bhd",
    title: "Team Lead, Technical",
    period: "Apr 2026 - Jul 2026",
    place: "Petaling Jaya",
    points: [
      "Led 8 developers across Flutter mobile and Java backend teams, coordinating multiple concurrent projects and technical delivery.",
      "Owned architectural decisions, code review practices, technical planning and stakeholder alignment for scalable client solutions.",
      "Led AI and LLM integration and automation initiatives using Gemini API, LangChain and LangGraph, and guided CI/CD, production reliability and mentoring.",
    ],
  },
  {
    company: "Nexstream Sdn Bhd",
    title: "Assistant Team Lead",
    period: "Aug 2025 - Apr 2026",
    place: "Petaling Jaya",
    points: [
      "Supported end-to-end delivery and technical direction for mobile, backend and AI-driven systems, translating business needs into production-ready designs.",
      "Contributed to architecture, coding standards, production deployments, team reviews and developer mentoring.",
    ],
  },
  {
    company: "Nexstream Sdn Bhd",
    title: "Senior Software Engineer",
    period: "Aug 2024 - Aug 2025",
    place: "Petaling Jaya",
    points: [
      "Built complex full-stack features and contributed to architecture refactoring for more maintainable applications.",
      "Optimised database queries and backend processing, reviewed code and resolved production performance issues.",
    ],
  },
  {
    company: "Nexstream Sdn Bhd",
    title: "Software Engineer",
    period: "Nov 2020 - Aug 2024",
    place: "Petaling Jaya",
    points: [
      "Developed and maintained production mobile applications, primarily with Flutter, for client-facing business systems.",
      "Integrated third-party APIs and payment systems, troubleshot production issues and improved existing codebases.",
    ],
  },
  {
    company: "INVENTECH",
    title: "AI Research Engineer",
    period: "Feb 2020 - Aug 2020",
    place: "Puchong",
    points: [
      "Worked on machine-learning models for weather forecasting, visual chip-defect recognition and video anomaly detection.",
    ],
  },
  {
    company: "BeacoHealth",
    title: "Computer Science Intern, R&D",
    period: "Sep 2018 - Jun 2019",
    place: "Petaling Jaya",
    points: [
      "Developed an interactive web application connected to an AI assistant, and contributed to an open-source cloud operating system.",
    ],
  },
];

export const education = {
  school: "University of Malaya",
  degree: "Bachelor of Computer Science, academic background in Artificial Intelligence",
  period: "2016 - 2020",
};

export const expertise = [
  {
    title: "Mobile",
    body: "Production Flutter apps, Android and iOS releases, signing and CI pipelines.",
    tools: ["Flutter", "Dart", "Firebase Cloud Messaging", "GitHub Actions"],
  },
  {
    title: "Backend and APIs",
    body: "Java and Python services, REST APIs, payment and third-party integrations, query tuning.",
    tools: ["Java", "Spring Boot", "Python", "REST", "Firestore"],
  },
  {
    title: "Frontend",
    body: "Web dashboards and product interfaces, with end-to-end coverage.",
    tools: ["TypeScript", "JavaScript", "Vue 3", "Playwright"],
  },
  {
    title: "AI and automation",
    body: "LLM features in real systems, agent workflows and automation pipelines.",
    tools: ["LangChain", "LangGraph", "Gemini API", "n8n"],
  },
  {
    title: "Real-time 3D",
    body: "Open-world rendering in the browser, profiled on real phones and held to download budgets.",
    tools: ["Three.js", "WebGPU", "WebGL2", "WebAssembly"],
  },
  {
    title: "Architecture and delivery",
    body: "System design, code review standards, CI gates, production reliability and mentoring.",
    tools: ["System design", "CI/CD", "Code review", "Mentoring"],
  },
];

export type Link = { label: string; href: string };
export type Shot = { src: string; alt: string; w: number; h: number };
export type Challenge = { title: string; problem: string; solution: string; result?: string };

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  /** Lid Awake has no imagery: its card shows its real source instead. */
  cover?: Shot;
  video?: { src: string; poster: string; label: string };
  live?: Link;
  repo?: Link;
  /** A live page that may be framed on the case study, behind a click. */
  embed?: { src: string; title: string; note: string };
  overview: string;
  approach: string[];
  flow: { title: string; steps: string[] };
  stack: string[];
  challenges: Challenge[];
  outcome: string;
  limits?: string[];
  gallery: (Shot & { caption: string })[];
};

const m = (name: string) => `/media/${name}`;

export const projects: Project[] = [
  {
    slug: "kl-rush",
    index: "01",
    name: "KL Rush",
    kind: "Open-world browser game",
    year: "2026",
    summary:
      "An open-world Kuala Lumpur you can drive, ride and walk through, in a browser tab or on a phone.",
    cover: {
      src: m("kl-towers-dusk-1600.webp"),
      alt: "KL Rush: KL Tower and the Petronas Twin Towers lit at dusk above the city, with mountains behind",
      w: 1600,
      h: 900,
    },
    video: {
      src: m("kl-drive-loop.mp4"),
      poster: m("kl-drive-poster.webp"),
      label: "Six seconds of KL Rush gameplay: driving up the mountain road through the forest",
    },
    live: { label: "Play KL Rush", href: "https://kl-rush.vercel.app" },
    repo: {
      label: "Public preview repo",
      href: "https://github.com/chengboonrong/kl-rush-preview",
    },
    overview:
      "KL Rush is a free open-world game that starts in Kuala Lumpur, with story missions, traffic, police chases, side jobs, and tropical rain. The 0.12.6 beta includes road, ETS train and express bus connections to northern Malaysia, plus ferry and flight routes to Langkawi. Alor Setar’s railway station was rebuilt from photos. It runs in browsers and as a desktop app for Windows, macOS and Linux. The public preview repository hosts release notes and feedback.",
    approach: [
      "Rules and state machines live in pure modules with no DOM and no Three.js, so plain Node tests can run them.",
      "Optional features load through dynamic imports behind flags, and each import has a reviewed size cap in CI.",
      "Performance work starts with frame-by-frame traces in WebKit at iPhone size, because that is the engine players on iPhone run.",
    ],
    flow: {
      title: "How a change reaches players",
      steps: [
        "Specification",
        "Pure logic and tests",
        "Size budgets",
        "Smoke test in a real browser",
        "Automatic deploy",
        "Error reports",
      ],
    },
    stack: [
      "Three.js",
      "WebGPU with WebGL2 fallback",
      "JavaScript modules, checked by TypeScript",
      "Jolt physics in WebAssembly",
      "Vite",
      "Electron",
      "Vercel",
      "Sentry",
      "Blender",
    ],
    challenges: [
      {
        title: "Stutter that averages could not see",
        problem: "Play felt rough on iPhone, but load times and average frame rate showed nothing.",
        solution:
          "Per-frame tracing in WebKit tied each slow frame to its cause: every car was building its own shader graph. Vehicles now share one graph, and compiled programs are kept alive between uses.",
      },
      {
        title: "Keeping iPhones on the fast renderer",
        problem:
          "iPhones run far better on WebGPU than on WebGL2, and one lost GPU device used to move a phone to WebGL2 for good.",
        solution:
          "Safari can drop the GPU device under memory pressure, and one such loss should not cost a player that speed. Now only a repeated visible loss switches renderer.",
      },
      {
        title: "A whole city in a small download",
        problem: "A browser game loses players while it loads, and every new feature adds code.",
        solution:
          "CI fails the build when a chunk passes its gzip cap, so a feature has to earn its size. Content lives in a cache that survives deploys, with retries for bad connections.",
      },
      {
        title: "Deciding what not to build",
        problem:
          "World streaming and occlusion culling are the textbook answers for an open world.",
        solution:
          "Profiling rejected both: geometry was a small part of peak load memory, and city areas are too large to hide. Instead the whole city stays loaded and each area is culled by distance. GPS uses a small custom A* on a road graph, with no routing library.",
      },
    ],
    outcome:
      "Public and playable, with regular releases. It runs on desktop browsers, phones and tablets, and as a desktop app.",
    limits: [
      "The Windows and Linux desktop apps have not yet been tried on real machines.",
      "The apps are not signed by Apple or Microsoft.",
    ],
    gallery: [
      {
        src: m("kl-street-chase-1280.webp"),
        alt: "Two police cars chasing a red car through a KL junction under a passing monorail",
        w: 1280,
        h: 720,
        caption: "A police chase under the monorail.",
      },
      {
        src: m("kl-alor-dusk-1600.webp"),
        alt: "Jalan Alor at dusk under rows of red lanterns, with hawker stalls and folding tables along the street",
        w: 1600,
        h: 900,
        caption: "Jalan Alor at dusk.",
      },
      {
        src: m("kl-klia-departure-hall-1600.webp"),
        alt: "KLIA Terminal 1 departure hall with white tree columns under a wooden shell roof",
        w: 1600,
        h: 900,
        caption: "The KLIA departure hall.",
      },
      {
        src: m("kl-smart-tunnel-flood-gates-1600.webp"),
        alt: "The SMART Tunnel closed for flooding, with its gates shut and lane signals red",
        w: 1600,
        h: 900,
        caption: "The SMART Tunnel closes in heavy rain.",
      },
      {
        src: m("kl-merdeka118-dusk-1600.webp"),
        alt: "Merdeka 118 at dusk, its faceted tower and spire outlined in white light above the lit city",
        w: 1600,
        h: 900,
        caption: "Merdeka 118 at dusk, rebuilt from photos.",
      },
    ],
  },
  {
    slug: "bike-taxi",
    index: "02",
    name: "Bike Taxi",
    kind: "Ride-hailing application",
    year: "2026",
    summary:
      "Rider and driver Android apps plus a web admin panel, from one Flutter codebase on Firebase with real road routing.",
    cover: {
      src: m("bike-rider-720.webp"),
      alt: "Bike Taxi rider app: a road route from pickup to drop, a $4.30 fare and a Book Bike button",
      w: 720,
      h: 1616,
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/bike-taxi" },
    overview:
      "A bike-only taxi MVP. Riders set pickup and drop on a map, see the fare and book. Drivers register, wait for approval, go online, accept and run the trip. An admin approves drivers and oversees rides from the web. It is a portfolio demo: no real riders, drivers or trips are behind it, and the screenshots show sample data.",
    approach: [
      "One Dart codebase builds three apps: Android flavors for rider and driver, and a web build for admin.",
      "Security lives in Firestore rules, not in the clients, and the rules have their own test suite against the emulator.",
      "A single decision to book: one vehicle type, so no tiers and no picker.",
    ],
    flow: {
      title: "The life of a ride",
      steps: ["Requested", "Accepted", "Started", "Completed"],
    },
    stack: [
      "Flutter",
      "Dart",
      "Firebase Auth (phone OTP)",
      "Cloud Firestore",
      "Security rules tests",
      "flutter_map",
      "OpenStreetMap",
      "Valhalla routing",
    ],
    challenges: [
      {
        title: "A fare the client cannot fake",
        problem:
          "The rider app routes and prices the trip, and anything a client sends can be forged.",
        solution:
          "Firestore rules reject a ride unless the road distance is plausible for the pins (no shorter than the straight line less 300 m, no more than four times it plus 2 km) and the fare matches the published formula.",
        result:
          "The rules check plausibility, not the exact route. A production launch should route and price in a Cloud Function.",
      },
      {
        title: "Only one driver gets the ride",
        problem: "Several approved drivers can see an open request at once.",
        solution:
          "The rules allow one transition, requested to accepted, and require the driver to take it as themselves, with name, plate and phone matching their record.",
      },
      {
        title: "Keeping three roles apart",
        problem: "Riders, drivers and admins share one database.",
        solution:
          "Read and write access is scoped per role and per ride state. Drivers cannot approve themselves, and strangers cannot read a ride. Nine rules tests cover these cases.",
      },
      {
        title: "Routing failures a rider can act on",
        problem: "A routing service fails in ways that mean nothing to a rider.",
        solution:
          'Valhalla error codes become plain instructions such as "Move the pin closer to a street", and a timeout gives a clear message instead of a stuck screen.',
      },
    ],
    outcome:
      "A complete demo that runs against the Firebase emulators, with an MIT licence and a documented path to going live.",
    limits: [
      "No address search, online payment, push notifications or ratings.",
      "Driver location is shared only while the app is in the foreground.",
      "Routing uses a public demo server by default. A real launch needs its own Valhalla.",
    ],
    gallery: [
      {
        src: m("bike-driver-720.webp"),
        alt: "Driver app: a trip in progress with its steps and an End Trip button",
        w: 720,
        h: 1616,
        caption: "Driver app, trip in progress.",
      },
      {
        src: m("bike-admin-mobile-720.webp"),
        alt: "Admin panel on a phone: network status and the latest rides",
        w: 720,
        h: 1559,
        caption: "Admin panel on a phone.",
      },
      {
        src: m("bike-admin-1600.webp"),
        alt: "Admin panel on desktop: network status and a table of the latest rides",
        w: 1600,
        h: 1000,
        caption: "Admin panel on desktop.",
      },
    ],
  },
  {
    slug: "starlake",
    index: "03",
    name: "Starlake",
    kind: "Generative pixel art",
    year: "2026",
    summary:
      "A living pixel-art lake under the stars, in one HTML file with no libraries and no image files.",
    cover: {
      src: m("starlake-night-1600.webp"),
      alt: "Starlake at night: snowy peaks, an aurora and a moon mirrored in a pixel-art lake",
      w: 1600,
      h: 900,
    },
    live: { label: "Open Starlake", href: "https://chengboonrong.github.io/starlake/" },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/starlake" },
    embed: {
      src: "https://chengboonrong.github.io/starlake/#seed=597222855&t=21",
      title: "Starlake, running live",
      note: "Click the sky for a shooting star, the lake for a ripple. Drag to scrub through the day.",
    },
    overview:
      "Starlake paints a mountain lake as pixel art and keeps it moving. Each visit builds a new landscape from a seed, and the scene runs through a full day: aurora and fireflies at night, sun glare and birds by day, mist at sunrise. The moon shows the real phase for today.",
    approach: [
      "Setup builds everything that never moves, then each frame repaints the scene into one pixel buffer.",
      "The scene is drawn small and scaled up, which makes per-pixel work affordable.",
      "The layer map stores what each pixel is, not its colour, because colour depends on the hour.",
    ],
    flow: {
      title: "One frame, back to front",
      steps: ["Sky", "Stars and moon", "Terrain", "Life", "Lake reflects it all", "Boat and reeds"],
    },
    stack: [
      "HTML canvas",
      "Plain JavaScript",
      "Seeded value noise",
      "Ordered dithering",
      "Swift (wallpaper build)",
    ],
    challenges: [
      {
        title: "Smooth colour in a pixel-art palette",
        problem: "Pixel art cannot blend colours smoothly.",
        solution:
          "A 4 by 4 Bayer matrix gives every pixel a threshold, and one rule then draws the banded sky, the soft edges of glows and clouds, and the shading on rock.",
      },
      {
        title: "A reflection with no extra code",
        problem: "Everything above the horizon has to appear in the water.",
        solution:
          "The lake is drawn late and reads the rows already painted above it, mirrored and shifted by waves that grow with depth. The moon, meteors and chimney smoke all reflect for free.",
      },
      {
        title: "Per-pixel work at 60 fps",
        problem: "On a 1080p screen the lake alone touches 23,040 pixels every frame.",
        solution: "A 320 by 180 scene scaled up with pixelated rendering keeps the work small.",
        result: "The repo records 60 fps in Chromium on an M1 MacBook Pro.",
      },
    ],
    outcome:
      "Live on GitHub Pages, about 1,000 lines of JavaScript. A macOS dynamic wallpaper built from the same scene is available as a release.",
    gallery: [
      {
        src: m("starlake-sunrise-1600.webp"),
        alt: "Starlake at sunrise with warm light over the peaks",
        w: 1600,
        h: 900,
        caption: "Sunrise.",
      },
      {
        src: m("starlake-noon-1600.webp"),
        alt: "Starlake at noon with white clouds and sun glare on the lake",
        w: 1600,
        h: 900,
        caption: "Noon.",
      },
      {
        src: m("starlake-sunset-1600.webp"),
        alt: "Starlake at sunset with a red sky mirrored in the water",
        w: 1600,
        h: 900,
        caption: "Sunset.",
      },
    ],
  },
  {
    slug: "kiosk-anatomy",
    index: "04",
    name: "Kiosk Anatomy",
    kind: "Interactive technical figure",
    year: "2026",
    summary:
      "An isometric, working cutaway of a self-service ordering kiosk, from the first touch to the kitchen and the pickup board.",
    cover: {
      src: m("kiosk-dark-652.webp"),
      alt: "Isometric drawing of an ordering kiosk with its side panel off, showing the screen, card reader, printer and pickup board",
      w: 652,
      h: 870,
    },
    live: {
      label: "Open the figure",
      href: "https://chengboonrong.github.io/kiosk-anatomy/dark.html",
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/kiosk-anatomy" },
    embed: {
      src: "https://chengboonrong.github.io/kiosk-anatomy/dark.html",
      title: "Kiosk Anatomy, running live",
      note: "Tap the screen to order, tap the card to pay, then break it with the buttons.",
    },
    overview:
      "A figure that explains a real system by letting you operate it. Tap the screen to order and the card to pay, and watch pulses travel the cables to the printer, the bank and the kitchen. Then break it: run the paper low, unplug the network, decline a card, or place an order big enough to need a PIN.",
    approach: [
      "A single model file holds every number the figure shows: prices, timings, printer speed and paper roll size.",
      "A build script writes the drawing, and an audit mode checks clearances, depth order and cable ends.",
      "Failure modes get the same care as the normal path, because that is where a system explains itself.",
    ],
    flow: {
      title: "The order path",
      steps: [
        "Touch glass",
        "Kiosk PC",
        "Card terminal",
        "Bank",
        "Receipt printer",
        "Kitchen",
        "Pickup board",
      ],
    },
    stack: [
      "Plain Node ES modules",
      "Generated SVG",
      "Vanilla JavaScript",
      "MIT isometric drawing kit",
    ],
    challenges: [
      {
        title: "Numbers that stay true",
        problem: "An explainer loses trust when its figures disagree with each other.",
        solution:
          "Every value on the page comes from one model file, so the readout, the screen and the receipt length cannot drift apart.",
      },
      {
        title: "Depth order in an isometric drawing",
        problem:
          "Many small parts have to overlap correctly, and a wrong order is hard to spot by eye.",
        solution:
          "The build has an audit flag that checks geometry directly: clearances, depth order and where each cable ends.",
      },
      {
        title: "Open to every input",
        problem: "A figure built on tapping shuts out keyboard and screen-reader users.",
        solution:
          "Every action has a key, status changes are announced through a live region, and the animation respects reduced-motion settings.",
      },
    ],
    outcome: "Live on GitHub Pages in light and dark versions, with no runtime dependencies.",
    limits: ["The kiosk is a model of a typical unit, not a specific product."],
    gallery: [
      {
        src: m("kiosk-light-652.webp"),
        alt: "The light version of the isometric kiosk figure",
        w: 652,
        h: 870,
        caption: "The light version.",
      },
    ],
  },
  {
    slug: "lid-awake",
    index: "05",
    name: "Lid Awake",
    kind: "macOS system utility",
    year: "2026",
    summary: "Keeps a MacBook awake with the lid closed, but only while it is plugged in.",
    live: {
      label: "Download the installer",
      href: "https://github.com/chengboonrong/lid-awake/releases/latest",
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/lid-awake" },
    overview:
      "A small macOS utility with no app and no menu bar icon. On AC power, sleep is disabled, so closing the lid does not sleep the Mac. On battery, normal sleep comes back. If you unplug while the lid is already closed, the Mac sleeps right away instead of staying awake in your bag.",
    approach: [
      "A root LaunchDaemon runs one short shell script every 10 seconds.",
      "The script changes nothing unless the wanted state differs from the current one.",
      "Both installer routes end at the same script, and a single command removes it all and restores normal sleep.",
    ],
    flow: {
      title: "Every 10 seconds",
      steps: [
        "Read power source",
        "Compare with SleepDisabled",
        "Set disablesleep if different",
        "Unplugged and lid closed? Sleep now",
      ],
    },
    stack: ["POSIX shell", "launchd", "pmset", "ioreg", "pkgbuild"],
    challenges: [
      {
        title: "Unplugging into a bag",
        problem:
          "Sleep stays disabled until something turns it back on, even with the lid shut on battery.",
        solution:
          "When power drops, the script reads the clamshell state from ioreg and calls pmset sleepnow if the lid is closed.",
      },
      {
        title: "A root script must not be replaceable",
        problem: "launchd runs the script as root, so any user who can edit it gains root.",
        solution:
          "It installs into a root-only folder, /Library/PrivilegedHelperTools, not /usr/local/sbin, which is user-owned on Intel Homebrew Macs.",
      },
      {
        title: "Installing without an app",
        problem: "People expect a double-click, but there is nothing to put in Applications.",
        solution:
          "A payload-free package whose postinstall step is the same install script used from source.",
      },
    ],
    outcome: "Version 1.0.1 is released on GitHub as a package of about 2 KB.",
    limits: [
      "The repo does not state a supported macOS range.",
      "The package is not signed by Apple, so macOS asks you to approve it in Privacy & Security.",
      "While plugged in, the Mac does not idle-sleep either.",
      "It does not watch temperature, and it conflicts with other tools that change disablesleep.",
    ],
    gallery: [],
  },
  {
    slug: "agentpulse",
    index: "06",
    name: "AgentPulse",
    kind: "Native macOS developer tool",
    year: "2026",
    summary:
      "A native Mac app for tracking AI coding sessions, token usage, estimated cost and resource use as agents work.",
    cover: {
      src: m("agentpulse-overview.webp"),
      alt: "AgentPulse dashboard showing coding sessions, their activity, token counts and estimated costs",
      w: 2240,
      h: 1440,
    },
    live: { label: "Get AgentPulse", href: "https://agentpulse.snitco.com/" },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/agentpulse" },
    overview:
      "AgentPulse reads local AI coding session logs and shows which sessions are working, idle or waiting for input. Animated pixel cats reflect session activity. The app combines token and cost history with CPU and memory figures where those measurements are available.",
    approach: [
      "Agent-specific adapters turn different session log formats into a common set of telemetry events.",
      "A local SQLite database keeps session history for usage charts and breakdowns by model or project.",
      "The Mac dashboard, menu bar, optional desktop strip above the Dock and desktop widgets show session activity at different levels of detail.",
    ],
    flow: {
      title: "From session log to dashboard",
      steps: [
        "Read local session logs",
        "Normalise agent events",
        "Deduplicate usage records",
        "Store history in SQLite",
        "Show activity and usage",
      ],
    },
    stack: ["Rust", "GPUI", "SQLite", "Swift", "WidgetKit", "Sparkle"],
    challenges: [
      {
        title: "Counting streamed replies once",
        problem:
          "Gemini CLI can write the same reply as it streams text, token counts and tool results.",
        solution:
          "The Gemini adapter identifies events by message ID and deduplicates them during ingestion and storage. It adds subagent usage to the parent session.",
      },
      {
        title: "Showing what the telemetry supports",
        problem:
          "Agents expose different metrics, and a token-based cost estimate can differ from a provider bill.",
        solution:
          "The app labels estimated costs and shows metrics where available. For Gemini CLI, it shows token counts and infers activity from how recently the log changed.",
      },
    ],
    outcome:
      "Version 0.0.18 is available for Apple silicon Macs running macOS 14 or later through Homebrew, a shell installer and GitHub Releases. It tracks Claude Code, Codex CLI, OpenCode, Grok CLI, Qwen Code and Gemini CLI sessions, with an optional desktop strip above the Dock and a menu bar summary showing per-session cat tiles, cost, plan limits, CPU and memory.",
    gallery: [
      {
        src: m("agentpulse-session-detail.webp"),
        alt: "AgentPulse session detail showing a context-size chart and running estimated cost",
        w: 2240,
        h: 1440,
        caption: "Context size per request and estimated cost for one session.",
      },
    ],
  },
  {
    slug: "ringgit-radar",
    index: "07",
    name: "Ringgit Radar",
    kind: "Price-tracking web app",
    year: "2026",
    summary:
      "An unofficial Malaysian Nintendo eShop tracker with prices in MYR, sale deadlines, price history and a saved wish list.",
    cover: {
      src: m("ringgit-radar-desktop.jpg"),
      alt: "Ringgit Radar on desktop showing sale filters and a grid of Nintendo eShop offers in ringgit",
      w: 1440,
      h: 900,
    },
    live: { label: "Open Ringgit Radar", href: "https://ringgitradar.snitco.com/" },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/ringgit-radar" },
    overview:
      "Ringgit Radar tracks Malaysian Nintendo eShop prices. Shoppers can see what is on sale, when offers end and the lowest price recorded since tracking began. The Flutter web app stores the wish list on the device.",
    approach: [
      "A Go collector records eShop prices in PostgreSQL, and a read API serves the catalogue and price history to the Flutter web app.",
      "A Raspberry Pi 3B hosts PostgreSQL, the read API, the nightly sweep and backups behind a Cloudflare Tunnel, while Vercel serves the static site and Flutter web app.",
      "The web app supports English, Bahasa Melayu and Simplified Chinese.",
    ],
    flow: {
      title: "From eShop price to history chart",
      steps: [
        "Collect Malaysian eShop prices",
        "Record prices in PostgreSQL",
        "Serve the read API",
        "Render offers and history in Flutter",
      ],
    },
    stack: ["Go", "PostgreSQL", "Cloudflare Tunnel", "Flutter Web", "Vercel", "Raspberry Pi"],
    challenges: [
      {
        title: "Giving the nightly sweep time to finish",
        problem:
          "A full sweep can exceed the public hosting time limit. A throttled Raspberry Pi also exceeded the collector’s previous 30-minute limit.",
        solution:
          "The Pi runs collection outside the web request path. Its systemd service now allows up to 60 minutes for the nightly sweep.",
      },
      {
        title: "Moving a wish list across domains",
        problem: "The wish list lives in browser storage tied to the old address.",
        solution:
          "The web migration carries saved wish lists and settings from the old address to the new one.",
      },
    ],
    outcome:
      "Live at ringgitradar.snitco.com as a web-only app, with price history, sale rankings and a device-local wish list.",
    gallery: [
      {
        src: m("ringgit-radar-phone.webp"),
        alt: "Ringgit Radar on a phone showing a price drop, the sale deadline and the wish list button",
        w: 780,
        h: 1688,
        caption: "A game’s price history, sale deadline and lowest recorded price.",
      },
    ],
  },
  {
    slug: "pandeng",
    index: "08",
    name: "Pandeng",
    kind: "Giant-climbing browser game",
    year: "2026",
    summary:
      "Climb four stone giants while they walk, fly, roll and strike, and put out the lamps they carry.",
    cover: {
      src: m("pandeng-lighthouse-1600.webp"),
      alt: "A small figure in a red cape faces a stone temple that walks on four legs with a burning lighthouse on its back",
      w: 1600,
      h: 900,
    },
    live: { label: "Play Pandeng", href: "https://chengboonrong.github.io/pandeng/" },
    overview:
      "The name is Chinese for climbing to the lamp. A fleet never came home, and the lamps left burning for it have held back the dawn for a thousand years. The statues woke, and took the lamps to go looking. You are the lamplighter, back to put the lamps out. Each giant is a level: reach it, grab on, climb while it tries to throw you off, and strike its lamps. A long fall kills you, and so does a stone fist or a foot. You wake back at the start, and the lamps you put out stay out. A fifth, quiet chapter ends the story.",
    approach: [
      "The giants are sculpted offline in Python from signed distance fields. A coarse copy of each field ships with the game.",
      "Hands, feet and the cape all read that field, so they rest on the carved stone and not on an invisible box.",
      "Scripted players with a human reaction delay must finish every level. One of them is clumsy on purpose, and its falls helped set the order of the levels.",
    ],
    flow: {
      title: "How a climb goes",
      steps: [
        "Find a way up",
        "Hold on through the shake",
        "Rest where it is flat",
        "Strike the lamp",
        "Climb to the next one",
      ],
    },
    stack: [
      "Three.js",
      "WebGL2",
      "GLSL",
      "Web Audio",
      "Python",
      "Blender",
      "MakeHuman base mesh",
      "CMU motion capture",
      "esbuild",
      "Playwright",
    ],
    challenges: [
      {
        title: "Holding on to something that moves",
        problem:
          "The giants walk, roll and dive with the player hanging on, and the smallest drift looks like sliding.",
        solution:
          "While the player grips, the position is kept in the space of the stone part being held, so it moves with that part exactly. Each step then corrects it against the distance field.",
        result: "Across 200 test grips of 12 seconds each, the hands never slid.",
      },
      {
        title: "A dive nobody could catch",
        problem:
          "One giant flies, and the way up is to jump for her robe as she passes. A script tried every jump time and found that 6 of 8 dives could not be caught at all.",
        solution: "She now levels out low over the water before she reaches the player.",
        result: "All 8 dives can be caught, with 0.35 to 1.1 seconds to spare.",
      },
      {
        title: "Everything in one file",
        problem: "The game had to run from a single HTML file with nothing else to download.",
        solution:
          "The meshes are quantised, stored as differences and compressed. The stone texture is drawn on the GPU at startup, and every sound is synthesised.",
        result: "About 6 MB in total, with no image or audio files.",
      },
    ],
    outcome:
      "Live on this site in English and Simplified Chinese, with touch, mouse and keyboard controls. The motion capture used in this project was obtained from mocap.cs.cmu.edu, created with funding from NSF EIA-0196217.",
    limits: [
      "Frame rate has not been measured across a range of phones. When a device cannot keep up, the game lowers its own resolution.",
    ],
    gallery: [
      {
        src: m("pandeng-climb-1600.webp"),
        alt: "The figure climbing the carved back of the walking temple, with the lit tower above",
        w: 1600,
        h: 900,
        caption: "Up the back of the lighthouse bearer.",
      },
      {
        src: m("pandeng-victory-1600.webp"),
        alt: "A headless winged statue with three burning lamps sweeps low past a broken column where the figure stands",
        w: 1600,
        h: 900,
        caption: "The headless victory flies past a broken column.",
      },
      {
        src: m("pandeng-arena-1600.webp"),
        alt: "A stone arena standing on its edge like a wheel, with fires burning in its arches",
        w: 1600,
        h: 900,
        caption: "The rolling arena, climbed from the inside.",
      },
      {
        src: m("pandeng-keeper-1600.webp"),
        alt: "The figure swings a hammer at the lamp on the shoulder of a helmeted stone giant",
        w: 1600,
        h: 900,
        caption: "Striking the lamp on the harbour keeper’s shoulder.",
      },
    ],
  },
  {
    slug: "teamstead",
    index: "09",
    name: "Teamstead",
    kind: "Self-hosted HR system",
    year: "2026",
    summary:
      "An open-source, self-hosted HR system for leave, payslips and HR admin, with an MCP connector for Claude and ChatGPT.",
    cover: {
      src: m("teamstead-architecture-dark-1600.webp"),
      alt: "Teamstead architecture: an MCP client and browser reach teamstead serve through nginx, backed by PostgreSQL 16, private file storage, hourly Google Directory reconcile and SMTP email",
      w: 1600,
      h: 893,
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/teamstead" },
    overview:
      "Teamstead lets employees check leave balances, submit or cancel leave and open payslips from Claude or ChatGPT, while HR manages staff, holidays, imports and approvals in a browser admin site. Claude and ChatGPT render balances, forms, payslips and pending approvals as interactive cards with buttons using A2UI, while other MCP clients receive plain text. Everything runs as one Rust binary backed by PostgreSQL 16, under the GNU AGPL-3.0-only licence.",
    approach: [
      "One static Rust binary serves HTTP routes, the stateless Streamable HTTP MCP endpoint, the OAuth 2.1 server, Google Directory reconciliation and database migrations.",
      "Security invariants live in PostgreSQL as well as application code: the app role can only read and insert into the audit log, and leave mutations take transactional row locks.",
      "The original Python service is kept frozen as the initial lift baseline. Four recorded replay suites (main server, dev mode, production settings and jobs) plus the official MCP conformance suite run in CI on every change. A manual drift check confirms Rust matches every recording while Python differs on the exact set of ADR-linked case IDs in rust/approved-changes.txt; because it checks case IDs rather than diffs, recording updates still rely on human review of actual effects against their ADRs.",
    ],
    flow: {
      title: "From chat request to HR record",
      steps: [
        "Sign in with Google and OAuth 2.1",
        "Preview leave dates and balance",
        "Confirm within 10 minutes",
        "Lock balance and write audit row",
        "Notify approver over SMTP",
      ],
    },
    stack: [
      "Rust",
      "Axum",
      "Tokio",
      "SQLx",
      "PostgreSQL 16",
      "OAuth 2.1",
      "MCP (Streamable HTTP)",
      "A2UI",
      "Docker Compose",
    ],
    challenges: [
      {
        title: "Porting from Python without silent behaviour drift",
        problem:
          "MCP tool errors are read by language models, and OAuth and chat clients expect stable status codes, headers and payloads even as the Rust service evolves beyond the initial port.",
        solution:
          "Rust started by matching the frozen Python reference (three Alembic migrations) across four recorded replay suites, then evolved through intentional Rust-only SQL migrations (through revision 0011 in v0.3.0, adding balance invariants, preview quotes, identity tracking, request history, import reviews, audit batching and OAuth code families) and owner-approved recording updates mapped by case ID and ADR in rust/approved-changes.txt. Every change runs the four replay suites and the official MCP conformance suite in CI, with manual drift checks available against the frozen Python baseline.",
        result:
          "Ships as one static musl binary built with rustls and aws-lc-rs with no OpenSSL, keeping existing Claude and ChatGPT connections valid across upgrades.",
      },
      {
        title: "Preventing double approvals and replayed logins",
        problem:
          "Concurrent submissions or manager actions can reserve overlapping leave or deduct a balance twice, and replayed OAuth codes or refresh tokens expose employee data.",
        solution:
          "Multi-step leave writes run inside PostgreSQL transactions that first lock the employee row with SELECT ... FOR NO KEY UPDATE, serializing concurrent submissions and decisions for the same employee (including across leave types) while leaving other employees and foreign-key checks unblocked; each operation then locks only the preview, request or balance rows it needs with FOR UPDATE in fixed order. Each OAuth login tracks a token family so reusing a refresh token, or repeating a verified authorization code exchange (added in v0.3.0), revokes the whole family.",
      },
      {
        title: "Keeping sensitive documents and edits safe",
        problem:
          "Medical certificates and payslips must stay private, and one mistaken click in HR admin can terminate an employee or change access.",
        solution:
          "Uploads check file magic bytes and stay in private storage with no-store headers and audited reads. Status, HR access and email edits open a preview first and require confirmation, and account status is checked live on every request.",
      },
    ],
    outcome:
      "Version 0.3.0 is the current release (following v0.2.0, which introduced interactive chat cards and the redesigned consent page), adding optional company branding on pages and emails, clearer notification emails, HR alerts for Directory sync failures and OAuth authorization-code token-family revocation. It ships multi-arch Linux container images (amd64 and arm64) under GNU AGPL-3.0-only, with eleven MCP tools (four writes) and guides for both free self-hosted trials and production Docker Compose deployments.",
    limits: [
      "Tested with synthetic employee data only; not yet used with real employee data.",
      "Google Directory sync has been tested only against stub endpoints, not a real Google Directory.",
      "Chat cards and Google sign-in were tested in Claude and ChatGPT on the web in v0.2.0 (not on a phone, with ChatGPT button presses taking about 5 to 8 seconds); v0.3.0 card style updates and Google sign-in have not been re-tested in the live chat apps.",
    ],
    gallery: [],
  },
  {
    slug: "unflatpack",
    index: "10",
    name: "Unflatpack",
    kind: "Assembly guide generator",
    year: "2026",
    summary:
      "Turn photos of a paper assembly manual into an animated, bilingual step-by-step guide that downloads as one offline HTML file.",
    cover: {
      src: m("unflatpack-preview-1280.webp"),
      alt: "Unflatpack preview: an isometric six-drawer rolling cabinet with a yellow top drawer sliding open and a playback scrubber",
      w: 1280,
      h: 640,
    },
    live: { label: "Open Unflatpack", href: "https://unflatpack.vercel.app" },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/unflatpack" },
    overview:
      "Unflatpack converts up to 12 photos of a printed furniture or hardware manual into an interactive isometric guide in English and Simplified Chinese. Readers can replay each step, scrub through the animation, check part counts and download a single HTML file that works offline. The public site on Vercel needs no account or backend: you can explore the 12-step cabinet example without a key, or bring your own Anthropic Claude, OpenAI or Google Gemini API key.",
    approach: [
      "The public site is purely static: the browser resizes photos to JPEG and sends them straight to the chosen AI provider, then clears the key on completion, provider switch or page exit.",
      "Generated scenes go through a strict schema and geometry validator before rendering, and the isometric viewer uses the same third-party MIT drawing kit as Kiosk Anatomy.",
      "Each downloaded guide embeds its own viewer code, styles and validated scene data in one self-contained HTML file, with an optional Node, Supabase and Stripe server mode for credit-based hosting.",
    ],
    flow: {
      title: "From paper manual to offline guide",
      steps: [
        "Upload manual photos",
        "Resize to JPEG in browser",
        "Generate bilingual scene JSON",
        "Validate schema and geometry",
        "Embed into one HTML file",
      ],
    },
    stack: [
      "JavaScript",
      "SVG",
      "esbuild",
      "Node.js",
      "Anthropic Claude",
      "OpenAI",
      "Google Gemini",
      "Vercel",
      "Supabase and Stripe (optional server mode)",
    ],
    challenges: [
      {
        title: "Catching bad geometry before a user sees it",
        problem:
          "Multimodal models can return out-of-bounds coordinates, missing shape references or animations that leave parts floating in mid-air.",
        solution:
          "A validator checks the full scene schema, bounds coordinates within 5,000 mm, caps shapes at 80, verifies every instance range, checks hinge angles within 180 degrees and requires every slide animation to end at [0, 0, 0].",
      },
      {
        title: "Choosing the default model on a real manual",
        problem:
          "Faster, cheaper models look tempting until they misread small hardware drawings.",
        solution:
          "Both Claude Opus 5.5 and Sonnet 5.5 were run on the same two-page six-drawer cabinet manual with the same prompt and high effort. Opus identified the push-in plug in step 4 while Sonnet told the reader to drive a screw.",
        result:
          "Claude Opus 5.5 is the default (4 min 32 s, 10,003 input and 31,146 output tokens, estimated at $0.66 vs Sonnet at 3 min 40 s and $0.33).",
      },
      {
        title: "Handling personal keys without a server",
        problem:
          "Sending user API keys through a hosted backend creates trust and operational risk, while saving keys in browser storage leaks them across sessions.",
        solution:
          "In personal-key mode the browser talks directly to the provider, keeps keys out of browser storage and exported HTML, and clears the field after every run or navigation.",
      },
    ],
    outcome:
      "Live at unflatpack.vercel.app as a static personal-key app with an interactive 12-step cabinet example you can open without a key, plus an optional self-hosted server mode with Supabase wallets and Stripe checkout.",
    limits: [
      "Validation checks structure and geometry, not whether the model read every printed drawing accurately; the published cabinet example required manual fixes against the paper manual.",
      "A two-page manual took about four and a half minutes with Claude Opus 5.5 while keeping the tab open.",
      "OpenAI and Gemini costs were not benchmarked on the cabinet manual.",
    ],
    gallery: [
      {
        src: m("unflatpack-step-01-en.webp"),
        alt: "Step 1 of the cabinet guide in English showing six drawer rails fitted to one side panel",
        w: 390,
        h: 844,
        caption: "Step 1 in English, light theme.",
      },
      {
        src: m("unflatpack-step-06-zh.webp"),
        alt: "Step 6 in Simplified Chinese showing four casters fitted to the cabinet on its side",
        w: 390,
        h: 844,
        caption: "Step 6 in Simplified Chinese.",
      },
      {
        src: m("unflatpack-step-12-dark.webp"),
        alt: "Step 12 in the dark theme showing the finished six-drawer cabinet in Simplified Chinese",
        w: 390,
        h: 844,
        caption: "Step 12 in the dark theme.",
      },
    ],
  },
  {
    slug: "gnm-live-face",
    index: "11",
    name: "GNM Live Face",
    kind: "Real-time 3D voice interface",
    year: "2026",
    summary:
      "A talking 3D clay head built on Google GNM Head and Three.js, with browser photo-to-head creation and live voice lip sync.",
    cover: {
      src: m("gnm-live-face-preview-1280.webp"),
      alt: "GNM Live Face running in the browser: a terracotta clay head with white sculpted hair speaking through Gemini Live alongside voice and lip-delay controls",
      w: 1280,
      h: 720,
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/gnm-live-face" },
    overview:
      "GNM Live Face gives Gemini Live and OpenAI GPT-Live an expressive clay face in the browser. It renders Google's GNM Head in Three.js with 24 voices, real-time lip sync, nine clause-by-clause moods, blinking, gaze shifts and nods while listening. A built-in character creator lets you start from 13 preset heads or from your own photos, pull the face directly with the mouse, adjust 38 sliders, pick from 14 clay hairstyles and copy a shareable head code.",
    approach: [
      "Both voice APIs deliver transcripts before audio, so the browser aligns upcoming phonemes against 16 frequency bands every 5 ms instead of guessing from raw sound alone.",
      "Photo-to-head fitting runs Google's 729-point landmark model inside a Web Worker using LiteRT.js so photos never leave the browser and the head keeps talking while fitting.",
      "Starter heads, face sliders and direct mesh pulling derive from GNM's statistical face space, while each hair lock is clay swept along a scalp curve and anchored to the nearest skin points.",
    ],
    flow: {
      title: "From live voice to moving clay",
      steps: [
        "Receive transcript ahead of audio",
        "Map words to stressed phonemes",
        "Match 16 audio bands every 5 ms",
        "Blend lips, jaw, mood and gaze",
        "Delay lips to match speaker output",
      ],
    },
    stack: [
      "TypeScript",
      "Three.js",
      "Vite",
      "Google GNM Head",
      "Gemini Live",
      "OpenAI GPT-Live",
      "LiteRT.js",
      "HeadAudio",
      "Python",
    ],
    challenges: [
      {
        title: "Lip sync that hits stops and handles Bluetooth delay",
        problem:
          "Audio-only lip sync misses bilabial closures like p, b and m, and Bluetooth or AirPlay speakers can lag half a second behind playback.",
        solution:
          "Because transcripts arrive 0.3 to 1.4 seconds early, a 5 ms matcher aligns expected phonemes to 16 frequency bands, prevents p, b, m, f and v from blending open, and waits for actual audio output latency with a manual delay slider. HeadAudio acts as fallback when text is absent.",
        result:
          "On held-out recordings across 24 voices, the right sound was on the lips 88 to 93% of the time for Gemini Live and 87 to 95% for GPT-Live, with 90% of onsets within 18 to 32 ms and p/b/m closures hitting 173 of 177 (Gemini) and 183 of 194 (GPT-Live).",
      },
      {
        title: "Fitting a 3D head from photos on the client",
        problem:
          "Uploading personal photos to a server raises privacy issues, and landmark inference on the main thread stalls 3D rendering.",
        solution:
          "A Web Worker handles photo fitting (loading about 45 MB on first use, most of it Google's landmark model) to extract 729 points per photo, then least squares solves for one head across all photos as a blend of 25 GNM shape components alongside camera, pose and expression.",
        result:
          "On 100 synthetic people, average surface error dropped from 3.4 mm for the base clay head to 2.3 mm from one front photo and 1.9 mm from five photos.",
      },
      {
        title: "Sculpting a head by dragging the clay",
        problem:
          "38 sliders give fine control, but dragging a cheek or nose directly feels much more natural.",
        solution:
          "Following Lewis and Anjyo's direct manipulation of blendshapes, a small least-squares solve moves the few sliders that bring the grabbed point to the pointer, while clay hair locks stay anchored to the nearest skin points.",
      },
    ],
    outcome:
      "Version 0.2.0 is released on GitHub under the MIT licence (the GNM head model is Apache 2.0), with a one-minute preview film showing an unscripted Gemini Live conversation and pages for expressions, lip sync and moods that need no API key; main adds browser photo-to-head fitting.",
    limits: [
      "English only, and single-word mood rules can be fooled by irony or broader context.",
      "Photos recover face shape only; hair, eyebrows and colours are chosen manually, and the millimetre figures come from synthetic faces rather than real photographs.",
      "Audio plays 0.15 s late so lips and sound meet, extreme slider combinations can let teeth or eyeballs touch skin, and it was tested only in Chrome on one Mac (except photos, which also work in Firefox and Safari's engine); very long sessions and other browsers are untested.",
    ],
    gallery: [
      {
        src: m("gnm-live-face-characters-1600.webp"),
        alt: "Grid of twelve clay heads in different skin tones, facial structures, eye colours and sculpted clay hairstyles",
        w: 1600,
        h: 661,
        caption: "Twelve heads built with the character creator.",
      },
    ],
  },
  {
    slug: "worldspindle",
    index: "12",
    name: "Worldspindle",
    kind: "Local-first Rust simulator",
    year: "2026",
    summary:
      "A local-first Rust simulator that runs apps against simulated devices and services, and judges outcomes from independent evidence.",
    cover: {
      src: m("worldspindle-architecture-dark-1600.webp"),
      alt: "Worldspindle architecture: sim-cli loads YAML worlds through sim-spec, sim-core runs protocol servers, fault proxies and Android or iOS app actors, and writes masked SQLite events and SHA-256 reports under runs/",
      w: 1600,
      h: 1563,
    },
    repo: { label: "GitHub repository", href: "https://github.com/chengboonrong/worldspindle" },
    overview:
      "Worldspindle tests what happens when real-world faults hit multi-actor systems, such as a payment committing right before the network drops the reply. Worlds and scenarios are declared in YAML against JSON Schema Draft 2020-12 and executed by a three-crate Rust workspace against synthetic or loopback protocol services, local backends, Android emulators and iOS simulators. Instead of trusting an app's own logs, assertions read independent resource snapshots and an append-only event journal.",
    approach: [
      "Three Rust crates separate schema loading and typed validation (sim-spec), execution and evidence capture (sim-core), and the CLI (sim-cli) with JUnit XML output for CI.",
      "Every run produces an append-only SQLite event journal, JSONL export, raw device or receipt artifacts, and a run.lock.json recording input and evidence SHA-256 digests.",
      "Parallel actor blocks use explicit barriers and failure policies (wait_all or fail_fast), and teardown failures quarantine the leaked lease and fail the run.",
    ],
    flow: {
      title: "How a scenario run is judged",
      steps: [
        "Validate world and scenario YAML",
        "Provision services, proxies and devices",
        "Run actors and inject faults",
        "Record masked events in SQLite",
        "Assert on independent snapshots",
      ],
    },
    stack: [
      "Rust",
      "Tokio",
      "SQLite (rusqlite)",
      "JSON Schema Draft 2020-12",
      "Android SDK / Simee / scrcpy",
      "Xcode simctl / idb",
      "JUnit XML",
    ],
    challenges: [
      {
        title: "Catching duplicate charges after a dropped reply",
        problem:
          "When a payment sandbox commits and the reply is lost, an app that retries with a new idempotency key silently double-charges the customer.",
        solution:
          "A scoped fault proxy drops the first upstream reply after commit, and the scenario asserts on the payment adapter's own independent capture ledger and the ESC/POS printer's recorded receipt jobs.",
        result:
          "The positive recovery scenario passes with 1 capture (MYR 24.50) and 1 receipt; the negative regression retries with a new key and fails with 2 captures (MYR 49.00).",
      },
      {
        title: "Running multiple iOS simulators without exhausting RAM",
        problem:
          "A default iOS simulator boots over 250 processes and uses roughly 2.4 to 2.5 GB of memory, making parallel mobile scenarios heavy on a laptop.",
        solution:
          "An optional slim mode turns off 102 unneeded simulator services while keeping UI taps, typing, accessibility trees, keychain, web views and local notifications working, and records the mode in run.lock.json.",
        result:
          "Measured on an M1 Max (iOS 27.0), memory dropped from 2.4 to 2.5 GB down to 0.84 GB for one simulator (about 100 processes), and from 4.3 to 5.2 GB down to 1.6 GB for two.",
      },
      {
        title: "Keeping secrets out of evidence and tests reproducible",
        problem:
          "CI scenarios need test-account credentials and real device diagnostics without leaking secrets into YAML files or run reports.",
        solution:
          "Variables using {secret_env: NAME} resolve at runtime and pass through a redactor before events and reports are written, while Android runners keep SDK emulators and Simee clones on separate console port ranges (5554 to 5616 and 5618 to 5680), iOS runs boot and delete a fresh simulator per run, and teardown is verified.",
      },
    ],
    outcome:
      "Version 0.2 is released as source with Android emulator diagnostics (verified on Android 15 Pixel 5 and Pixel Tablet in GitHub Actions); main adds the v0.3 loopback protocol lab and v0.4 parallel multi-actor and iOS/Android app-actor previews.",
    limits: [
      "Source distribution only; Cargo publication and licence selection remain open.",
      "Screenshots are saved unmasked, and full app-actor runs execute locally rather than in CI.",
      "Physical devices, general HTTP route mocks and an embedded desktop UI are not yet implemented.",
    ],
    gallery: [],
  },
];

export const recentReleases = [
  {
    name: "Boss, Bungkus!",
    summary:
      "A Malaysian roadside-stall game with a new trailer, out now on the App Store for iPhone. Android early-access sign-ups are open.",
    link: { label: "Visit the game page", href: "/boss-bungkus/" },
  },
  {
    name: "11:47PM",
    summary:
      "A first-person psychological horror game built in Godot for GitHub Game Off 2026, with a downloadable preview.",
    link: {
      label: "View the GitHub release",
      href: "https://github.com/chengboonrong/the-condo/releases/tag/v0.6.0",
    },
  },
  {
    name: "FotoFree",
    summary:
      "An iPhone and iPad photo cleaner that lets you review a small batch at a time. Version 1.2.1 is on the App Store.",
    link: { label: "View FotoFree", href: "https://chengboonrong.github.io/fotofree-site/" },
  },
];

/** The real script from lid-awake, shown verbatim on its case study and its card. Do not edit. */
export const lidAwakeSource = `current=$(pmset -g | awk '/SleepDisabled/ {print $2}')
current=\${current:-0}

if pmset -g ps | head -1 | grep -q "AC Power"; then
  want=1
else
  want=0
fi

[ "$current" = "$want" ] && exit 0

pmset -a disablesleep "$want"
logger -t lid-awake-on-ac "disablesleep -> $want"

# Unplugged while the lid is already closed: sleep now rather than stay awake in a bag.
if [ "$want" = 0 ] && ioreg -r -k AppleClamshellState -d 4 | grep -q '"AppleClamshellState" = Yes'; then
  pmset sleepnow
fi`;
