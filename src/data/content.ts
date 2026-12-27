export const profile = {
  name: "Aryamaan Roy Choudhury",
  shortName: "Aryamaan",
  email: "roychoudhury.a@northeastern.edu",
  location: "Boston, MA",
  github: "https://github.com/Arya85693",
  linkedin: "https://www.linkedin.com/in/aryamaan-roy-choudhury-7830b6352/",
  resume: "/resume.pdf",
};

export const codeRequestHref = (title: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`Code access request: ${title}`)}`;

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Address shown in the browser-frame bar above the screenshot. */
  frameUrl?: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  period: string;
  role: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlights: string[];
  facts?: { value: string; label: string }[];
  /** "How I kept it honest": the testing safeguards, shown on the home page card. */
  honesty?: string[];
  /** Steps of the system, drawn as a flow at the top of the case study. */
  pipeline?: { step: string; detail: string }[];
  /** A research paper built on the project, linked from its case study. */
  paper?: { title: string; summary: string; href: string; meta: string[] };
  live?: string;
  github?: string;
  codeOnRequest?: boolean;
  /** Featured projects get the large card on the home page. */
  featured?: boolean;
  images: ImageAsset[];
  caseStudy: {
    problem: string;
    sections: { title: string; body?: string; points?: string[] }[];
    sampleOutput?: {
      title?: string;
      caption: string;
      columns: string[];
      rows: string[][];
      /** Index of the row to emphasize. */
      highlightRow?: number;
    };
    notes?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "matchup-dna",
    index: "01",
    title: "Matchup DNA",
    kind: "Machine learning · Quantitative research",
    period: "Oct 2026 – Present",
    role: "Solo developer",
    tagline: "Tennis win probabilities, locked in before the first serve.",
    summary:
      "A Python research system that rates every ATP and WTA player from their full match history and gives each upcoming match a win probability. Every forecast is stored before the match starts, and a Next.js site shows the forecasts, what drove them, and how they scored.",
    // Home page cards show the first five; the case study shows all.
    stack: ["Python", "scikit-learn", "LightGBM", "SQLite", "Next.js", "NumPy", "TypeScript"],
    highlights: [
      "Built calibrated ATP and WTA prediction models from Elo, surface Elo, logistic regression, and opponent-adjusted serve and return features, each tested on later years than it was trained on.",
      "Back-tested the models against betting-market prices on 13,846 matches, measuring calibration, whether the model adds anything to the price, and simulated returns.",
      "Picked the winner in 65.9% of 31,791 matches from 2021 to October 2026, 1.7 percentage points more than always picking the higher-ranked player.",
    ],
    facts: [
      { value: "361k+", label: "pro matches in the history" },
      { value: "13,846", label: "matches tested against the market" },
      { value: "65.9%", label: "winners picked, 31,791 matches" },
    ],
    honesty: [
      "The test plan, keep rules, and hashes of the code and inputs were fixed before each final test.",
      "When I found 65 matches counted twice, I published a correction and kept the original result as the official one.",
      "The betting market still beats the model, by 0.024 log loss per match, and the site says so.",
    ],
    pipeline: [
      { step: "Match history", detail: "361,571 ATP and WTA matches from audited sources" },
      { step: "Point-in-time features", detail: "Built in date order, so nothing comes from after the match" },
      { step: "Frozen models", detail: "Elo, then logistic regression with serve-return and round features" },
      { step: "Locked forecasts", detail: "Append-only SQLite with a hash chain and a public Git ledger" },
      { step: "Website", detail: "Next.js reads verified snapshots and never computes in the browser" },
    ],
    paper: {
      title: "Do Players Choke in Big Matches? Evidence from 26 Years of Professional Tennis",
      summary:
        "A working paper that uses Matchup DNA’s calibrated Elo ratings to test whether players’ big-match records carry information the ratings miss. Across 130,460 matches they mostly look like chance, and past records did not improve out-of-sample forecasts of 7,476 later big matches, so the live model has no player-specific big-match adjustment.",
      href: "/research/big-match-choking-paper.pdf",
      meta: ["Working paper v4.1", "Not peer reviewed", "23 pages"],
    },
    live: "https://www.matchupdna.com/",
    github: "https://github.com/Arya85693/matchup-dna",
    featured: true,
    images: [
      {
        src: "/project-images/matchupdna-home.png",
        alt: "Matchup DNA home page asking who wins the next match and how sure we should be, over a photo of a clay-court rally",
        width: 2524,
        height: 1334,
        frameUrl: "matchupdna.com",
      },
      {
        src: "/project-images/matchupdna-calibration.png",
        alt: "Matchup DNA calibration chart, headed “Forecasts of about 75% won about 75% of the time”: observed win rate against forecast probability in 10-point bands for the Phase 4 model (2,453 held-out matches), the Phase 3 model (13,732 held-out matches), the ITF M1 model (13,537 held-out matches), and the interim ITF live record (440 matches), with the points following the diagonal of perfect calibration",
        width: 2528,
        height: 1324,
        frameUrl: "matchupdna.com/lab",
      },
      {
        src: "/project-images/matchupdna-model-lab.png",
        alt: "Matchup DNA Model Lab comparing the log loss of Elo, surface Elo, and the Phase 3 and Phase 4 models with the betting market on the same 13,846 matches",
        width: 2526,
        height: 1192,
        frameUrl: "matchupdna.com/lab",
      },
      {
        src: "/project-images/matchupdna-compare.png",
        alt: "Matchup DNA player comparison of Jannik Sinner and Carlos Alcaraz with their Elo ratings and a 17-match head-to-head record split by surface",
        width: 2526,
        height: 1332,
        frameUrl: "matchupdna.com/players/compare",
      },
    ],
    caseStudy: {
      problem:
        "Rankings and Elo tell you who is stronger, but not how likely an upset is, or whether a forecast deserves any trust. I wanted to build tennis forecasts the way a quant research team would: probabilities that mean what they say, tested only on matches the model had never seen, compared with the betting market, and recorded before every match so the track record can’t be edited afterwards.",
      sections: [
        {
          title: "Data & point-in-time features",
          body:
            "The history is 361,571 tour-level ATP and WTA matches from Jeff Sackmann’s archive, plus two newer sources that I audited against it match by match, and ESPN scoreboards for upcoming fixtures. Every feature is built by replaying matches in date order, so a forecast only ever uses information from before its match. Players are linked across sources by a tested identity crosswalk rather than by name, because the sources spell names differently.",
        },
        {
          title: "Models, one phase at a time",
          points: [
            "Elo and surface-adjusted Elo first, with their settings tuned on 1990–2009 and scored on later years.",
            "A logistic regression that adds ranking, time away from the tour, and recent form. On 13,732 held-back matches from 2024 to May 2026 it beat recalibrated surface Elo by 0.0078 log loss per match, on both tours and in every year.",
            "Opponent-adjusted serve and return estimates that shrink short records toward the tour average and give recent matches more weight.",
            "A round-aware model that also uses the earlier rounds of the same tournament. It was the clearest gain, with an interval that excluded zero in every test period.",
            "LightGBM was no better than the logistic model with the same inputs, so I kept the logistic model because it can be explained term by term.",
          ],
        },
        {
          title: "Testing without fooling myself",
          points: [
            "Chronological splits: training on 2010–2020, choosing models on 2021–2023, and scoring the final choice once on 2024 onward.",
            "A keep rule fixed in advance for every new feature, and a frozen protocol, with hashes of the code and every input, written before each final test.",
            "The pre-registered June–October 2026 test of the serve-return model gained 0.0040 log loss per match, but its interval just included zero (p = 0.055), so I report it as not proven.",
            "After that test I found 65 matches counted twice when two sources were combined. I fixed it and published an erratum, and kept the original result as the official one.",
            "Calibration is checked, not assumed: when the model gives a player about 75%, that player wins about 74% of the time.",
          ],
        },
        {
          title: "Against the betting market",
          points: [
            "Opening odds with the bookmaker’s margin removed, using a method chosen on 2021–2023 only.",
            "The market beat the best model by 0.024 log loss per match on 13,846 matches. Blending the model into the price added nothing, and where the two disagreed, results followed the market.",
            "A paper betting rule that backed the model’s value picks lost 8.9% per unit staked. That is a negative result, and the site reports it plainly.",
          ],
        },
        {
          title: "Live forecasting & the website",
          points: [
            "Both frozen models run twice a day and issue forecasts at least 30 minutes before each match starts.",
            "Forecasts go into append-only SQLite tables with a hash chain, plus a public ledger committed to Git, so no forecast can be changed after its match.",
            "A prospective record started on 9 November 2026 and gets its one final evaluation in July 2027.",
            "The Next.js site on Vercel reads published snapshots, checks each file against a SHA-256 manifest, and never computes a probability in the browser. It has match forecasts with the inputs behind them, player profiles and head-to-heads, a Model Lab, and a forecast archive.",
          ],
        },
      ],
      sampleOutput: {
        title: "Benchmark results",
        caption: "Every forecast scored on the same 13,846 matches, January 2024 to October 2026. Lower log loss is better.",
        columns: ["Forecast", "Accuracy", "Log loss"],
        rows: [
          ["Betting market (opening)", "68.07%", "0.5896"],
          ["Phase 4 model", "65.42%", "0.6132"],
          ["Phase 3 model", "65.27%", "0.6156"],
          ["Surface Elo", "64.53%", "0.6266"],
          ["Elo", "64.44%", "0.6267"],
        ],
        highlightRow: 1,
      },
      notes:
        "Matchup DNA is a research project, not betting advice, and the betting market forecasts better than it does. The 65.9% accuracy figure pools 2021–2026, including years used to choose the model, so the pre-registered tests above are the stronger evidence.",
    },
  },
  {
    slug: "hoops-stock-market",
    index: "02",
    featured: true,
    title: "Hoops Stock Market",
    kind: "Sports analytics · Full-stack",
    period: "Sep 2024 – Present",
    role: "Solo developer",
    tagline: "An NBA player market where prices move with real games.",
    summary:
      "Every NBA player has a stock price. A Python pipeline turns game data into player values, and a Next.js site lets you browse the market, see why a price moved, and paper-trade with simulated money.",
    stack: ["Python", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "React"],
    highlights: [
      "The data pipeline has processed more than 91,000 NBA games into player prices.",
      "Each player has two prices. Fair Value moves slowly with on-court performance, and Market Price adds projection, demand, sentiment, and team context on top of it.",
      "Users get $100k in simulated money to trade 500+ players, with their own login and portfolio.",
    ],
    facts: [
      { value: "91k+", label: "NBA games processed" },
      { value: "500+", label: "players priced" },
      { value: "~30 min", label: "repricing cycle" },
    ],
    live: "https://hoopsstockmarket.com/",
    github: "https://github.com/Arya85693/NBA-superstar-prediction",
    images: [
      {
        src: "/project-images/hoopsstockmarket-landing.png",
        alt: "Hoops Stock Market home page showing a near real-time market snapshot with board total, repricing pulse, and latest mover",
        width: 2522,
        height: 1326,
        frameUrl: "hoopsstockmarket.com",
      },
      {
        src: "/project-images/hoopsstockmarket-player.png",
        alt: "Hoops Stock Market player page for Luka Doncic: a “cooling off” player insight explaining that Market Price ($163.08) sits just above Fair Value ($162.70) after a quieter game, and a paper-trade panel with buy and sell prices",
        width: 2524,
        height: 1334,
        frameUrl: "hoopsstockmarket.com/player",
      },
      {
        src: "/project-images/hoopsstockmarket-portfolio.png",
        alt: "Hoops Stock Market portfolio page: $99,575.40 of buying power, an open Jayson Tatum position with its average cost, current price, and unrealized P&L, inline buy and sell controls, and a recent-activity table of paper trades with realized P&L",
        width: 2534,
        height: 1288,
        frameUrl: "hoopsstockmarket.com/portfolio",
      },
    ],
    caseStudy: {
      problem:
        "A box score tells you what happened in one game, but not how much that game should change a player’s value. I wanted a way to track player value over a season, see why it went up or down, and make paper trades to back up an opinion about a player.",
      sections: [
        {
          title: "Data ingestion & ETL",
          body:
            "A Python pipeline ingests NBA game data, normalizes it, and writes player-level records to a Supabase (PostgreSQL) backend. The pipeline has processed more than 91,000 NBA games, and the board refreshes on an ingestion cycle of roughly 30 minutes when new regular-season or playoff games arrive.",
        },
        {
          title: "Two-layer pricing model",
          points: [
            "Fair Value is the slow, performance-driven layer that moves with on-court production across recent games.",
            "Market Price tracks Fair Value plus explainable premiums for projection, demand, sentiment, and team context, and reprices every ingestion cycle, even between games.",
            "Each player page shows whether the market is trading at a premium or discount to Fair Value, so price and value can be compared directly.",
          ],
        },
        {
          title: "Trading & portfolios",
          points: [
            "Users start with $100,000 in simulated buying power and trade whole shares.",
            "Fills execute around the live Market Price with a 3% bid/ask spread: buys fill just above the mid and sells just below it.",
            "Authentication and per-user portfolios and watchlists are backed by Supabase.",
          ],
        },
        {
          title: "Pages",
          points: [
            "The market board lets you search and sort 500+ players by price, outlook, market cycle, and last-game movement.",
            "Each player page has a price chart and a short written explanation of what happened and why the price moved.",
            "There are also Radar, Portfolio, and Guide pages.",
          ],
        },
      ],
      notes:
        "Hoops Stock Market is a model-driven simulation with paper currency only. Prices refresh on ingestion cycles rather than tick by tick, and nothing on the platform is real money or investment advice.",
    },
  },
  {
    slug: "pitchsidegm",
    index: "03",
    title: "PitchsideGM",
    kind: "Sports simulation · Machine learning",
    period: "Dec 2026 – Present",
    role: "Creator and product lead, AI-assisted build",
    tagline: "A soccer management game built on real match data.",
    summary:
      "A free browser game where you run a real soccer club: squad, tactics, transfers, finances, and the board. Player ratings are calculated from real match statistics, and the match engine uses models trained on real decisions. I designed and directed it, and most of the code was written with Claude Code.",
    stack: ["TypeScript", "React", "Python", "scikit-learn", "three.js", "Supabase", "IndexedDB", "Vite", "GitHub Actions"],
    highlights: [
      "Designed and directed an AI-assisted build of a game covering 21 European leagues, 364 clubs, and more than 10,000 real players.",
      "Player ratings come from real per-90 statistics and market values, not from another game.",
      "In matches, players choose actions using a model trained on 1.88 million real decisions from StatsBomb open data.",
    ],
    facts: [
      { value: "10,299", label: "real players rated" },
      { value: "364", label: "clubs in 21 leagues" },
      { value: "1.88M", label: "real decisions in the training data" },
    ],
    pipeline: [
      { step: "Real data", detail: "Match statistics, squads, and results collected in Python" },
      { step: "Ratings", detail: "13 attributes per player, adjusted for minutes and team possession" },
      { step: "Decision models", detail: "Logistic regression trained in scikit-learn and exported as JSON" },
      { step: "Game engine", detail: "TypeScript simulation running in a Web Worker" },
      { step: "Browser", detail: "React screens, 2D or 3D matches, and saves on the player’s device" },
    ],
    live: "https://www.pitchsidegm.com/",
    github: "https://github.com/Arya85693/pitchsidegm",
    images: [
      {
        src: "/project-images/pitchsidegm-new-game.png",
        alt: "PitchsideGM new game screen: a choice of starting in summer 2026 or from today’s real table, three difficulty levels, and Borussia Dortmund selected with its board expectations, best players, and transfer budget",
        width: 1506,
        height: 1131,
        frameUrl: "pitchsidegm.com/new",
      },
      {
        src: "/project-images/pitchsidegm-live.png",
        alt: "PitchsideGM live match in the 3D view: Dortmund 0–0 Mainz after 60 minutes, with the momentum bar, live stats including expected goals of 0.84 to 0.25, a text commentary feed, and player ratings beside the pitch",
        width: 1690,
        height: 1172,
        frameUrl: "pitchsidegm.com/live",
      },
      {
        src: "/project-images/pitchsidegm-scout.png",
        alt: "PitchsideGM scout search for “left back under 23 under $10M”, showing the filters it understood (value, age, and position) and a list of matching players with a reason for each",
        width: 1888,
        height: 1167,
        frameUrl: "pitchsidegm.com/scout",
      },
      {
        src: "/project-images/pitchsidegm-player.png",
        alt: "PitchsideGM player page for Lamine Yamal: 92 overall and 96 potential, 13 attributes calculated from real per-90 statistics, and his rating in each of his best positions",
        width: 1912,
        height: 1240,
        frameUrl: "pitchsidegm.com/player",
      },
      {
        src: "/project-images/pitchsidegm-deal.png",
        alt: "PitchsideGM transfer talks for goalkeeper Stole Dimitrievski: Valencia ask for €2.0M, reject two €1.0M offers, and end the talks, beside the scout’s price advice and the effect on the club’s budget",
        width: 1742,
        height: 1246,
        frameUrl: "pitchsidegm.com/transfers",
      },
      {
        src: "/project-images/pitchsidegm-dashboard.png",
        alt: "PitchsideGM dashboard for Borussia Dortmund: the next match away to Köln, league position, form, injuries, and a board panel showing the manager under pressure at 51 confidence",
        width: 1688,
        height: 1146,
        frameUrl: "pitchsidegm.com/dashboard",
      },
    ],
    caseStudy: {
      problem:
        "I wanted a soccer management game that is free, opens in a browser, and gets its player ratings from what players actually did on the pitch. That meant turning real statistics into ratings, making simulated matches behave like real ones, and running a world of 364 clubs without a server.",
      sections: [
        {
          title: "How it was built",
          body:
            "I set the concept, the features, and the rules for what data to use, then directed Claude Code, an AI coding agent, which wrote most of the code, tests, and documentation. Decisions I made include calculating ratings instead of copying them, running the simulation in the browser, and training the match engine on real event data.",
        },
        {
          title: "Player ratings",
          points: [
            "A player’s level blends market value with match performance, and performance counts for more as he plays more minutes.",
            "His individual attributes come from per-90 percentiles against players in the same position. Small samples are pulled toward the average.",
            "Defending and passing numbers are adjusted for possession, so players aren’t rewarded or punished for how much of the ball their team has.",
          ],
        },
        {
          title: "Match engine",
          points: [
            "A multinomial logistic regression gives the chance of a pass, dribble, cross, or shot from the player’s position, role, pressure, and the score. Player attributes and tactics then adjust those odds.",
            "A second model, trained on 161,505 passes, picks which teammate receives the ball.",
            "Both were tested on matches kept out of training. The action model’s log loss was 0.50, against 0.81 for the hand-made table it replaced, and the pass model found the real target 50% of the time, against 19% for the old rule.",
            "Matches are seeded, so watching a match and simulating it instantly give the same result.",
          ],
        },
        {
          title: "Transfers and scouting",
          points: [
            "Each selling club has a hidden lowest price. It makes counter-offers, and it walks away after too many low bids.",
            "Scout search understands plain English such as “left back under 23 under €10M”. It uses written rules, not a language model, so it is instant and free to run.",
          ],
        },
        {
          title: "Running without a server",
          points: [
            "The simulation runs in a Web Worker, so the screens stay responsive, and saves are kept in the browser with IndexedDB.",
            "Optional cloud backups use Supabase, with row-level security so each user can only reach their own saves.",
            "A GitHub Actions job checks football news every six hours. Events such as points deductions need reports from two different outlets before they reach the game.",
          ],
        },
      ],
      notes:
        "PitchsideGM is a non-commercial student project and is not affiliated with any club, league, or player.",
    },
  },
];

// Research & Technical Communication: an independent working paper from Matchup DNA, then ENGW3302 (Advanced
// Writing in the Technical Professions) coursework. Kept apart from `projects` on purpose: these are papers and
// communication pieces, not software.

export const researchCourse = "ENGW3302 Advanced Writing in the Technical Professions · Northeastern University";

// The big-match ("do players choke?") working paper, built on Matchup DNA's Elo ratings. Every figure below is
// quoted from v4.1 of the paper (v4.1 was an editorial revision; no result changed from v4.0); update them together if the paper is revised.
export const bigMatchPaper = {
  id: "big-match-research",
  category: "Independent research · Matchup DNA",
  title: "Do Players Choke in Big Matches?",
  subtitle: "Evidence from 26 years of professional tennis",
  fullTitle: "Do Players Choke in Big Matches? Evidence from 26 Years of Professional Tennis",
  // The paper's question, as its abstract puts it.
  researchQuestion:
    "Do some tennis players perform better or worse in big matches than their ratings predict, and would knowing this improve match forecasts?",
  description:
    "Using 130,460 ATP and WTA matches from 2000 to May 2026, I compared every big-match result (semi-finals, finals, and late Grand Slam rounds) with a calibrated Elo forecast. I tested whether players differ by more than chance, simulated how large a trait the tests could miss, and checked whether past big-match records would have improved forecasts of later ones.",
  // The abstract's conclusion, without overstating it: a modest trait is not ruled out.
  finding:
    "Big-match records vary about as much as chance predicts, and adding a player’s past big-match or clutch record did not improve out-of-sample forecasts. A modest trait can’t be ruled out. The one pattern that held up is tour-wide: Elo is more overconfident in WTA big matches than in regular ones.",
  facts: [
    { value: "130,460", label: "matches analysed, 2000–2026" },
    { value: "7,476", label: "big matches forecast out of sample" },
    { value: "0 of 18", label: "trait tests significant after correction" },
  ],
  skills: ["Statistical Inference", "Simulation & Power Analysis", "Out-of-Sample Evaluation", "Python", "Technical Writing"],
  meta: ["Working paper v4.1", "Not peer reviewed", "23 pages"],
  pdf: "/research/big-match-choking-paper.pdf",
  // Figure 3 of the paper: variance of players' mean residuals ÷ the variance chance alone would produce.
  // Players with at least 10 matches of each kind; p from 2,000 simulations.
  varianceRatios: [
    { group: "Finals only", atp: 1.07, wta: 1.16 },
    { group: "Semi-finals and finals", atp: 1.04, wta: 1.0 },
    { group: "All big matches", atp: 1.1, wta: 0.93 },
    { group: "Regular matches", note: "reference", atp: 1.03, wta: 1.3 },
  ],
};

// The paper the infographic adapts. On the site it is the supporting piece: linked from the bottom of the
// infographic card, with its research question shown up front.
export const researchPaper = {
  title: "From Accurate Measurements to Injury Prevention – Evaluating Wearable Sensor Reliability in Sports",
  // From the paper's problem statement: "...whether those measurements are reliable enough to support
  // injury-prevention decisions."
  researchQuestion: "Are wearable sensor measurements reliable enough to support injury-prevention decisions?",
  // The paper's answer, in its own terms (Analysis section).
  finding:
    "Accurate measurement, useful prediction, and demonstrated injury prevention are different claims. Better sensor accuracy is necessary but not sufficient, and none of the six studies shows that adjusting training based on wearable data reduces injuries.",
  skills: ["Research Synthesis", "Technical Writing", "Sports Biomechanics", "Critical Analysis", "Academic Research"],
  meta: ["6 peer-reviewed studies", "IEEE citations", "6 pages"],
  pdf: "/research/wearable-tech-injury-prevention-paper.pdf",
};

export type InfographicSlide = { src: string; alt: string };

export const infographic = {
  id: "wearables-research",
  title: "Can Wearable Technology Actually Prevent Injuries?",
  category: "Multimodal Technical Communication · Data Visualization",
  description:
    "An eight-panel Instagram-style educational carousel adapting my academic research for athletes and coaches. It combines sports photography, diagrams, scientific findings, and data visualization to explain why collecting performance data does not automatically lead to injury prevention.",
  skills: [
    "Scientific Communication",
    "Data Visualization",
    "Information Design",
    "Audience Adaptation",
    "Canva",
    "Datawrapper",
  ],
  // The eight panels, rendered from the original design at 1440 × 1800 (its own 4:5 page size, scaled uniformly;
  // nothing cropped). The carousel is the only way the infographic is shown; no PDF is published.
  width: 1440,
  height: 1800,
  slides: [
    {
      src: "/research/infographic/slide-01.webp",
      alt: "Title slide: “Can wearable tech actually prevent injuries?” over a photo of a footballer in a blue kit bent over, holding his leg. Subtitle: “More tracking data doesn’t always mean fewer injuries. Here’s what the research tells us.”",
    },
    {
      src: "/research/infographic/slide-02.webp",
      alt: "“What do wearables actually track?” Photos of three footballers wearing tracking gear above four cards: distance (how far an athlete travels during training or competition), speed (how fast an athlete runs, including high-speed efforts), acceleration (how quickly an athlete speeds up or slows down), and joint motion (estimates of joint angles and movement patterns). Footer: “Tracking movement isn’t the same as predicting injury.”",
    },
    {
      src: "/research/infographic/slide-03.webp",
      alt: "“Tracking is not prevention.” Three stacked steps: 01 Track, measure movement and training workload (what happened?); 02 Predict, use patterns to estimate potential injury risk (what might happen?); 03 Prevent?, demonstrate that data-guided decisions actually reduce injuries (did the intervention work?). Footer: “An accurate measurement is not proof of injury prevention.”",
    },
    {
      src: "/research/infographic/slide-04.webp",
      alt: "“How accurate are wearable sensors?” One study, Ekdahl et al. (2023) with 11 participants, found differences from under 0.1° to 24.1° between wearable IMU and laboratory motion-capture joint-angle measurements. Readings differ with calibration, movement, and joint or angle. Footer: “A sensor that works well for one movement may be less accurate for another.”",
    },
    {
      src: "/research/infographic/slide-05.webp",
      alt: "“When workload spikes, injury risk can rise.” A bar chart of relative non-contact injury risk at very high acute-to-chronic workload ratios among players with low chronic workloads, from Bowen et al. (2020): decelerations 6.58, accelerations 5.90, low-intensity distance 5.39. Headline figure: 5–7x higher relative risk under these conditions, in 33 professional footballers over 3 seasons. Footer: “Higher observed injury risk does not mean that wearable monitoring has been proven to prevent injuries.”",
    },
    {
      src: "/research/infographic/slide-06.webp",
      alt: "“What wearable data can and can’t tell us.” Can help: track workload, spot changes, inform decisions. Can’t guarantee: exact injury risk, universal accuracy, injury prevention. Footer: “Use wearable data as a tool for decision-making – not as a guarantee of athlete safety.”",
    },
    {
      src: "/research/infographic/slide-07.webp",
      alt: "“Use the data. Don’t blindly trust it.” Three steps: 01 check the measurements (use sensors validated for the movement and metric being tracked), 02 look at the pattern (compare recent workloads with the athlete’s training history), 03 add human judgment (consider athlete feedback and professional assessment before making changes). Closing line: “Better data + better judgment: more informed decisions – not guaranteed injury prevention.”",
    },
    {
      src: "/research/infographic/slide-08.webp",
      alt: "“The research behind the data.” Featured research: Ekdahl et al. (2023), how sensor calibration affects movement measurement accuracy (panel 4), and Bowen et al. (2020), how training workload patterns relate to injury rates (panel 5). Additional studies: Chia et al. (2021), Macadam et al. (2019), Mason et al. (2024), Kim et al. (2026). A QR code links to the full reference list.",
    },
  ] satisfies InfographicSlide[],
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  stack?: string[];
  link?: { href: string; label: string };
  image?: ImageAsset;
  note?: string;
};

export const experience: Experience[] = [
  {
    company: "AdaptSkillAI",
    role: "Software Engineering Intern",
    location: "Maharashtra, India · Remote",
    period: "Feb 2026 – Oct 2026",
    summary:
      "An early-stage startup developing an adaptive learning platform. Contributed to learner-facing interfaces, assessment workflows, and company registration functionality.",
    bullets: [
      "Built a learner dashboard using Next.js and React, integrating training scenarios, category filters, module listings, and progress indicators.",
      "Developed adaptive assessment logic in TypeScript, implementing performance-based progression, targeted micro-learning, and remediation workflows.",
      "Built company registration forms using TypeScript and Zod, implementing input validation, API payload transformation, and backend registration integration.",
    ],
    stack: ["TypeScript", "React", "Next.js", "Zod", "REST APIs", "Tailwind CSS"],
    note: "Additional implementation details are confidential while the product remains in development.",
  },
  {
    company: "StratEdge Africa",
    role: "Web Development Intern",
    location: "Port Louis, Mauritius · Remote",
    period: "Jan 2026 – Aug 2026",
    summary: "I was the only developer on the company’s website.",
    bullets: [
      "Designed and built the company’s live website by myself, based on what the business needed.",
      "Made it a responsive multi-page Next.js site with Services, Insights, About, and Contact pages.",
      "Set up reusable components and content models so the team can add services and insights without rewriting code.",
      "Deployed it on Vercel and maintained it, including performance fixes and making updates easier.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: { href: "https://strat-edge-africa-website.vercel.app/", label: "Visit live site" },
    image: {
      src: "/project-images/stratedgeafrica-landing.png",
      alt: "StratEdge Africa website home page: strategy, intelligence and investment insight for Africa",
      width: 2532,
      height: 1330,
    },
  },
  {
    company: "Weiss Asset Management",
    role: "Investment Analyst Intern",
    location: "Boston, MA · Remote",
    period: "Jan 2022 – Feb 2022",
    summary: "Equity research and portfolio building in a selective investment program.",
    bullets: [
      "Did equity research and portfolio analysis as part of the program.",
      "Built and presented a simulated $1M stock portfolio in Excel, including the allocation strategy and risk modeling.",
      "The portfolio returned 2–3% above its benchmark. I used Monte Carlo simulations and scenario analysis to test it.",
    ],
    stack: ["Excel", "Monte Carlo simulation", "Scenario analysis"],
  },
];

export const leadership = [
  {
    org: "The Sports Analytics Club",
    role: "President (formerly Vice President)",
    period: "Aug 2026 – Present",
    detail:
      "Run the club with three other executive board members. Coordinated four hands-on workshops on data analysis and statistical modeling, and organized members into semester-long sports analytics project groups.",
  },
  {
    org: "Northeastern University Oakland",
    role: "Student Programming Board",
    period: "Sep 2024 – Dec 2024",
    detail:
      "Handled logistics, scheduling, and promotion for campus events, and used student feedback to plan future ones.",
  },
  {
    org: "EcoHarmony",
    role: "Head of Outreach",
    period: "Oct 2023 – Apr 2024",
    detail:
      "Led outreach for a 150+ member sustainability organization, raised engagement by 15%, and maintained a tracking system that logged 18,500+ lbs of recycled materials.",
  },
];

export const education = {
  school: "Northeastern University",
  degree: "B.S. Computer Engineering and Computer Science",
  location: "Boston, MA",
  graduation: "May 2028",
  gpa: "3.83 / 4.00",
  program: "Global Scholars Program — Oakland & London, Sep 2024 – May 2025",
  coursework: [
    "Algorithms and Data",
    "Introduction to Databases",
    "Computer Systems",
    "Analysis of Random Phenomena",
  ],
  honors: ["Dean’s List — Fall 2025, Spring 2026", "Eta Kappa Nu — inducted March 2026"],
  certificates: [
    { name: "Machine Learning", issuer: "Crimson Data Science" },
    { name: "3D Printing, AI & ML Fundamentals", issuer: "Singapore International Science Camp" },
    { name: "Game Changers: AI and the Future of Live Sports", issuer: "IBM SkillsBuild" },
  ],
};

export type SkillGroup = {
  label: string;
  items: string[];
  featured?: string[];
  evidence: string;
  /** Spans the full row of the grid (used for a group that would otherwise sit alone in the last row). */
  wide?: boolean;
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "SQL", "C++", "TypeScript / JavaScript", "Java", "OCaml"],
    featured: ["Python", "SQL", "C++"],
    evidence:
      "I use Python and SQL the most, mainly for Matchup DNA and Hoops Stock Market. I use TypeScript for web work like the Matchup DNA, Hoops, and StratEdge Africa sites. Java and OCaml are from classes, and I’m working on getting better at C++.",
  },
  {
    label: "Data & quantitative",
    items: ["pandas", "NumPy", "scikit-learn", "LightGBM", "Logistic regression", "Elo ratings", "Calibration & backtesting", "Hypothesis testing & power analysis", "Monte Carlo simulation", "Excel modeling"],
    evidence: "Used for the Matchup DNA models, market backtests, and big-match research paper, the Hoops Stock Market pricing, and my internship at Weiss Asset Management.",
  },
  {
    label: "Web & backend",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML / CSS",
      "Node.js",
      "Express",
      "Supabase / PostgreSQL",
      "SQLite",
      "MongoDB",
      "Vercel",
    ],
    evidence: "Used for Matchup DNA, Hoops Stock Market, PitchsideGM, and the StratEdge Africa website. Node.js, Express, and MongoDB are from an earlier team project.",
  },
  {
    label: "Developer tools",
    items: ["Git & GitHub", "GitHub Actions", "AI-assisted development", "OpenAI / OpenRouter APIs"],
    evidence:
      "Git and GitHub for all my projects, and GitHub Actions runs the scheduled Matchup DNA forecast jobs and tests. I built PitchsideGM by directing Claude Code, and used the OpenRouter API in an earlier team project.",
  },
  {
    label: "Hardware & lab",
    items: [
      "Arduino",
      "Raspberry Pi",
      "Circuit prototyping",
      "Oscilloscope",
      "LTSpice",
      "SolidWorks",
      "Fusion 360",
      "AutoCAD",
    ],
    evidence: "From Computer Engineering classes and labs.",
  },
  {
    label: "Research & communication",
    items: [
      "Technical writing",
      "Research synthesis",
      "Scientific communication",
      "Data visualization",
      "Information design",
      "Canva",
      "Datawrapper",
    ],
    evidence:
      "From my working paper on choking in big tennis matches, my ENGW3302 research paper on wearable sports technology, and the eight-panel infographic I adapted from it for athletes and coaches. The infographic’s injury-risk chart was made in Datawrapper.",
    wide: true,
  },
];

export const interests = [
  {
    title: "Sports analytics",
    body: "Recruitment, the draft, transfers, and performance data. I’m most interested in figuring out which stats really tell you something about a player. Most of my projects are in this area.",
  },
  {
    title: "Health & human performance",
    body: "Wearables and sensors collect a lot of data about the body, and much of it is noisy. I’d like to help make that data reliable while letting people control how it’s used. It’s a big part of why I care about the hardware side.",
  },
  {
    title: "Quantitative systems",
    body: "I got into markets through probability, pricing, and risk. I used Monte Carlo simulations for portfolio modeling at Weiss Asset Management, Hoops Stock Market runs on a two-layer pricing model, and Matchup DNA tests its tennis forecasts against betting-market prices.",
  },
];
