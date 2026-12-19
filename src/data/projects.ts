/* ==========================================================
 * PROJECTS.TS — Single source of truth for all project data
 * ----------------------------------------------------------
 * HOW TO ADD A PROJECT (fully static, no CMS):
 *   1. Copy any object below.
 *   2. Give it a unique `slug` and the next `number`.
 *   3. Set `featured: true` to surface it in the homepage showcase.
 *   4. Fill in `links` once the project is deployed (optional).
 * The home showcase, /projects archive, filters, and /projects/[slug]
 * detail pages all read from this array automatically.
 * ========================================================== */
import type { Project } from '@/types'

export const projects: Project[] = [
    {
        slug: 'collusion-graph',
        number: '01',
        title: 'CollusionGraph',
        subtitle: 'Graph Deep Learning for Collusion Detection',
        year: '2026',
        category: 'Graph ML',
        featured: true,
        oneLiner:
            'One graph model that screens money laundering and bid-rigging cartels as the same problem — hidden coordination that only shows in the network.',
        description:
            'CollusionGraph treats two very different crimes — money laundering and bid-rigging cartels — as one underlying problem: coordination between parties that leaves a structural fingerprint in a network. Six public datasets are unified into a single graph schema, scored by four parallel model arms, calibrated and fused, then rolled up by community into a ranked, explained queue for a human investigator — served behind a strict read-only trust boundary with a grounded GenAI copilot.',
        highlights: [
            'Unified graph schema turns six public datasets across two crime domains into one domain-agnostic node/edge representation — a single stack for laundering and bid-rigging alike',
            'Four scoring arms in parallel: supervised GNNs (GATv2 / GraphSAGE / R-GCN with focal loss), unsupervised graph anomaly detection (DOMINANT / GAE), hand-built structural features, and gradient-boosted baselines',
            'On a 488k-node national contract network with no answer key, the unsupervised deep model recovers ~92% of bid-together cartels vs ~12% for a non-learning baseline',
            'Calibrating scores before combining them made the ensemble ~9× stronger — the single highest-value fix, same models and data',
            'Explanation layer: PGExplainer evidence, a 9-pattern FATF/OECD motif matcher, and a read-only GenAI copilot that grounds every number and cannot assert guilt',
        ],
        tech: [
            'PyTorch', 'PyTorch Geometric', 'GATv2', 'GraphSAGE', 'R-GCN',
            'PyGOD', 'scikit-learn', 'XGBoost', 'LightGBM',
            'NetworkX', 'python-igraph', 'Leiden',
            'Polars', 'Pandas', 'PyArrow', 'DuckDB', 'Pydantic',
            'FastAPI', 'Uvicorn',
            'NVIDIA NIM', 'BM25',
            'React', 'TypeScript', 'Vite', 'TailwindCSS', 'Zustand',
            'TanStack Query', 'Sigma.js', 'graphology', 'GSAP', 'Motion',
            'Hydra', 'Weights & Biases',
            'AWS', 'Docker', 'pytest', 'ruff', 'mypy',
        ],
        metrics: [
            { label: 'Cartels Recovered', value: '~92%' },
            { label: 'Graph Edges', value: '1.45M' },
            { label: 'Ensemble Gain', value: '9×' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'frostline',
        number: '02',
        title: 'FrostLine',
        subtitle: 'Early Warning of Tether Freezes on TRON',
        year: '2026',
        category: 'Web3',
        featured: true,
        oneLiner:
            'Early warning for USDT wallets on TRON that Tether later freezes: 22.2M public transfers, every feature cut before the public freeze vote, and one test scored under rules locked in advance.',
        description:
            "FrostLine asks whether the USDT wallets on TRON that Tether later freezes can be told apart from comparable wallets before the freeze, using only their public activity, and how early. On TRON a freeze starts as a public two-of-three multisig vote, so every feature stops an hour before that vote rather than at the freeze. A wallet universe fixed before the data pull, 22.2 million USDT transfers, 87 point-in-time features and look-alike comparison wallets drawn at the same moment feed models compared on separate tuning months. The rules, the kept model and the warning line were written into an analysis lock before any test score, and the verdict was read from six sentences fixed in advance. The signal is real, at 0.851 AUROC against matched wallets seven days before the vote, but at a fixed workload it did not beat the best single-feature rule with confidence, so the locked verdict reads \"real, but no better than a checklist\". Daily warning lists are sealed as salted Merkle roots and stamped on Bitcoin, so a hit can be proved later without revealing anyone else on the list. A freeze is the issuer's decision, not a finding of crime, and no score is shown for a wallet that was never frozen. A four-person team project, where I was project lead, solution architect and lead developer.",
        highlights: [
            'Information stops at the public vote, not the freeze: 9,328 of 9,357 freezes matched to their multisig proposals (median gap 68 minutes, 23 in 2026), and every feature is cut one hour before the vote, so the model never sees activity from after the target was public',
            'A published early-detection benchmark rebuilt to three decimals (AUROC 0.965), then re-tested one change at a time: cut seven days before the vote and scored against look-alike wallets instead of ordinary ones, it falls to 0.871, and most of the drop comes from the matched comparison',
            '22.2M USDT transfers (Jan 2024 – Oct 2026) pulled inside BigQuery\u2019s free tier for a wallet universe fixed before the pull; planted zero-value transfers removed and small planted deposits split into a separate Clean feature set; 87 point-in-time features over 7–180-day windows; 14 automated leakage checks that stop the pipeline on any failure',
            'Random, activity-only, a FATF red-flag checklist, the best single feature, logistic regression, LightGBM, an MLP and time-respecting GraphSAGE compared on separate tuning months, with GraphSAGE dropped by its pre-set rule. On the test months the kept LightGBM ranks a later-frozen wallet above a matched one 85 times in 100, already 90 days before the vote, while at real-world scale 4.4 in 1,000 warnings were right (a lower bound)',
            'Analysis lock recorded before any test score and stamped on Bitcoin with OpenTimestamps the same day; daily lists sealed as salted RFC 6962 Merkle roots; a cost-to-frame simulation planted up to 10,000 USDT into 200 wallets and none crossed the warning line; three local LLM agents (LangGraph, Qwen on Ollama) draft notes on frozen wallets only, with every number checked by code and every note approved by a person',
        ],
        tech: [
            'Python', 'Google BigQuery', 'LightGBM', 'Dagster', 'LangGraph', 'React 19',
            'TronGrid API', 'Polars', 'pandas', 'DuckDB', 'Pandera', 'MLflow',
            'scikit-learn', 'PyTorch', 'PyTorch Geometric', 'NetworkX', 'statsmodels',
            'FastAPI', 'Server-Sent Events', 'Ollama', 'OpenTimestamps', 'Merkle Trees',
            'TypeScript', 'Vite', 'TanStack Router', 'TanStack Query', 'three.js',
            'React Three Fiber', 'Sigma.js', 'D3', 'GSAP', 'Zod',
            'pytest', 'Hypothesis', 'Vitest', 'Playwright', 'Ruff', 'GitHub Actions',
        ],
        metrics: [
            { label: 'USDT Transfers', value: '22.2M' },
            { label: 'Test AUROC', value: '0.851' },
            { label: 'Leakage Checks', value: '14' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'tessera',
        number: '03',
        title: 'TESSERA',
        subtitle: 'Multi-Agent LLMs for UAE Regulatory Checks',
        year: '2026',
        category: 'Agentic AI',
        featured: true,
        oneLiner:
            'Seven LLM agents check synthetic investment, trading and crypto offers against UAE regulator records, and a pre-registered test asks whether the crew beats one agent with the same model, tools and knowledge.',
        description:
            "UAE residents are told to check that an investment, trading or crypto offer comes from a licensed firm before sending money, but that check is split across five regulators, each with its own register, alert list and scope. Impersonators copy real firms' names, addresses and reference numbers, so finding a name on a register proves nothing on its own. TESSERA takes a clearly labelled synthetic offer, works out which regulators could be relevant, checks each register and alert list, compares the offer's contact and payment details with the official record, and returns exactly one of three results: consistent with the official record, conflicts with it, or could not verify, with every claim linked to evidence. The research question is whether a crew is worth it. A single agent gets the same model, decoding, tools, rule knowledge and runner code, and the comparison is registered before any test run, with a tie counted as a valid result. It runs at no cost on open-weight models and never gives a verdict on any firm or person.",
        highlights: [
            'Seven agents with separate jobs (Jurisdiction, three regulator agents for the CMA, DFSA and VARA, Clone-check, a Reconciler that owns no facts, and a Verifier) exchange typed challenges, responses and resolutions on an event-sourced blackboard; the Verifier can veto a result but only ever make it more cautious',
            'Every claim cites evidence minted by deterministic tools (register and alert lookups, look-alike domain, phone and IBAN checks), and a decision-policy engine and a language linter run as code gates, so a result never calls a firm a scam or a site a clone, and never recommends an investment',
            'A fairness contract, enforced by a test, gives the crew and the single agent the same model, decoding, tools, rule cards, output contract and runner code; nine conditions add majority voting over five runs, a doubled output budget and ablations that switch off sharing, challenges and the Verifier one at a time, scored on false-reassurance rate and macro-F1 with exact McNemar and paired-bootstrap tests',
            'Legal by construction: network calls to regulator domains are blocked in code, restricted DFSA facts are recorded by hand and masked before any request leaves the machine, only offers marked synthetic are accepted, and a commit guard in a pre-commit hook and in CI keeps real data and keys out of the public repository',
            'Zero budget: open-weight Nemotron models on NVIDIA\u2019s free API catalog, paced at the roughly 4 requests a minute the free tier actually sustains rather than the 40 it advertises; a Next.js 16 Orchestration Theater streams the crew live over Server-Sent Events, beside an Arena for side-by-side runs and a Lab that keeps real-record and synthetic results apart; 780+ tests across pytest, Vitest and Playwright',
        ],
        tech: [
            'Python', 'LangGraph', 'Nemotron', 'FastAPI', 'Pydantic', 'Next.js 16',
            'NVIDIA API Catalog', 'httpx', 'Server-Sent Events', 'SQLite',
            'RapidFuzz', 'tldextract', 'phonenumbers', 'schwifty',
            'React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'Zod',
            'pytest', 'Hypothesis', 'mypy', 'Ruff', 'Vitest', 'Playwright', 'axe-core',
            'GitHub Actions', 'uv',
        ],
        metrics: [
            { label: 'LLM Agents', value: '7' },
            { label: 'Eval Conditions', value: '9' },
            { label: 'Automated Tests', value: '780+' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'fresh-control-tower',
        number: '04',
        title: 'Fresh Control Tower',
        subtitle: 'AI Replenishment for UAE Fresh Grocery',
        year: '2026',
        category: 'AI/ML',
        featured: true,
        oneLiner:
            'AI replenishment for UAE fresh grocery: it recovers the demand that stockouts hide, forecasts it as a range and decides what to order and when, with 94% fewer lost sales than the legacy rule in a calibrated synthetic backtest.',
        description:
            "Fresh Control Tower is an AI replenishment prototype for a fictional UAE fresh-grocery chain, presented as a boardroom pitch with a working dashboard. Recorded sales understate demand whenever a shelf runs empty, so the pipeline first recovers that hidden demand, then forecasts it as a range, sets order-up-to levels by simulation-optimisation under a shelf-life guard, plans ahead for festivals and sudden spikes, and ranks suppliers under disruption. No public dataset has a stock ledger, Gulf festivals and suppliers together, so the models run on a synthetic UAE world calibrated to real fresh-retail data (FreshRetailNet), where true demand is known and every synthetic number is labelled as such. Results are reported against the targets fixed in the plan, including the one the AI missed. A team project in which I led the plan, the data foundation (14 cleaning rules over 12.4M rows and a UAE festival calendar with a source for every date), the data contracts, CI, deployment and the 65-page report.",
        highlights: [
            'Hidden-demand recovery: recorded sales understate true demand by 32.4% in the 2026 test window; profile recovery brings the daily bias to −1.5%, and in a masking test on real FreshRetailNet-50K data it moves forecast bias from −18.9% to −0.4%',
            'Nine gradient-boosted quantile models (P10, P50 and P90 for horizons up to 35 days): at 1–7 days, WAPE 30.5% against 44.4% for seasonal-naive, 36.0% for a moving average and 34.5% for ETS; an ablation shows stock status is worth 11.9 WAPE points and weather nothing',
            'Ordering by simulation-optimisation: per-SKU service levels tuned out of sample on an order-up-to rule with a shelf-life guard, a surge planner for festivals such as Ramadan and a same-day top-up for unannounced spikes; suppliers ranked with AHP, entropy weighting and TOPSIS, matching a published worked example to six decimals',
            '200 paired Monte Carlo runs over all 320 store-SKU series of the 2026 test window: lost sales −93.7%, shelf availability 69.4% → 97.7%, and total cost lower in every run of every stress window (Ramadan, stockpiling, a Hormuz disruption, summer). Absolute waste rose 64% because the AI serves about 30 points more demand; at equal availability it is about 40% lower, and both figures are reported',
            'Seven-page static Next.js dashboard with a global Scenario Console: the Python inventory engine, ported to TypeScript, runs Monte Carlo what-ifs in a Web Worker and is held to 36 golden cases from the Python reference; 13 strict Zod data contracts between pipeline and web app, a 3D supplier-route globe, and 41 end-to-end tests with axe checks at three viewports',
        ],
        tech: [
            'Python', 'scikit-learn', 'pandas', 'Next.js 16', 'TypeScript', 'React Three Fiber',
            'NumPy', 'SciPy', 'statsmodels', 'PyArrow', 'jsonschema',
            'Quantile Regression', 'Monte Carlo Simulation', 'AHP', 'TOPSIS',
            'React 19', 'Tailwind CSS 4', 'Zustand', 'Zod', 'Recharts', 'D3',
            'three.js', 'Motion', 'Web Workers',
            'pytest', 'Vitest', 'Playwright', 'axe-core', 'GitHub Actions', 'Vercel',
        ],
        metrics: [
            { label: 'Lost Sales', value: '−94%' },
            { label: 'Total Cost', value: '−72%' },
            { label: 'Monte Carlo Runs', value: '200' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'rimal',
        number: '05',
        title: 'RIMAL',
        subtitle: 'Reinforcement Learning for Desert Solar Cleaning — a Negative Result',
        year: '2026',
        category: 'Reinforcement Learning',
        featured: true,
        oneLiner:
            "An RL benchmark for cleaning a desert solar plant, calibrated to DEWA's own field data — where deep RL lost every hypothesis to a tuned rule, and a Kalman filter cut soiling-estimate error 17.7×.",
        description:
            "RIMAL (رمال, \"sands\") is a reinforcement-learning benchmark for photovoltaic soiling and cleaning dispatch at Dubai's Mohammed bin Rashid Al Maktoum Solar Park. It builds a simulator from ten years of NASA POWER weather and aerosol data, calibrates it to DEWA's published cleaning-robot field trial, reproduces the cleaning-interval optimum from the literature as a falsification gate, and then tests four hypotheses about where a learning agent should beat a well-tuned rule — with PPO, a belief-state PPO, a learned fleet estimator and a distributional QR-DQN. Deep RL did not win any of them. The value was somewhere else: the hard part of PV cleaning is state estimation, not control, and a Kalman filter over the plant's own performance ratio reduced soiling-estimate error 17.7× and made cleaning decisions immune to sensor noise that collapses a naive rule. The project ships with 195 tests and eight acceptance gates declared before each milestone was built, and as a live site that runs the same physics in the browser, including the trained PPO actor's forward pass.",
        highlights: [
            "Simulator calibrated to DEWA's own field trial (soiling 0.14–0.33 %/day, cleaning efficiencies 69–99%) on ten years of measured Dubai weather; specific yield 1,703–1,802 kWh/kWp against the Global Solar Atlas reference of 1,791.5",
            "Falsification gate before any agent was trained: with the admissible cleaning cost fixed in advance, the simulator's optimum lands inside the published 28–34 day band (31 d at $60/MWp per pass, 34 d at $75) — and the optimum is flat: any interval from 16 to 57 days is within 1% of optimal",
            "Four hypotheses, four negative results on held-out years: PPO lost to a tuned threshold by $20/MWp/yr, a belief-state agent added +$29 (p = 0.17), a learned fleet estimator ranked five robots perfectly (Spearman ρ = 1.00) and still lost $103/yr, and QR-DQN lost on CVaR@5% by $501 with a risk dial that produced no ordering",
            "The finding that transfers: under a noisy performance-ratio signal a naive threshold rule collapses 17.2% and cleans ~98 times a year instead of 8; from 3% noise a blind calendar beats it; a Kalman filter holds within $13 across the whole 1–10% noise range",
            "Engineering discipline as the credibility argument: acceptance criteria declared before each milestone, 195 tests, seven defects found in our own work and recorded at the site of each fix, a browser port of the physics verified against the Python engine to 7e-5, zero cost and CPU-only",
        ],
        tech: [
            'Python', 'PyTorch', 'Gymnasium', 'pvlib', 'NumPy', 'pandas',
            'SciPy', 'PyArrow', 'matplotlib', 'pytest',
            'PPO', 'QR-DQN', 'Kalman filter', 'NASA POWER API',
            'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4',
            'three.js', 'react-three-fiber', 'framer-motion', 'GSAP', 'Lenis',
            'D3', 'Puppeteer', 'Vercel',
        ],
        metrics: [
            { label: 'Estimate Error Cut', value: '17.7×' },
            { label: 'Hypotheses Falsified', value: '4 / 4' },
            { label: 'Tests · 8 Gates', value: '195' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'algoviz',
        number: '06',
        title: 'AlgoViz',
        subtitle: 'Real-Time Market-Microstructure Intelligence',
        year: '2026',
        category: 'AI/ML',
        featured: true,
        oneLiner:
            "Binance's full L2 order book reconstructed live and turned into order flow, regime and calibrated probabilities every 200 ms — with a model scored exactly as it is served, and honest enough to show no edge at 5 seconds.",
        description:
            "AlgoViz is a real-time market-microstructure platform. A streaming FastAPI engine consumes Binance's trade and diff-depth feeds, reconstructs the full L2 order book, and turns the raw event flow into a small set of well-defined numbers — order-flow imbalance, microprice, liquidity, volatility regime and calibrated next-move probabilities — rendered live in a Next.js frontend as a price × time liquidity heatmap, with an orbitable 3D terrain on request. Signals, alerts and event-driven backtests share one condition language. The model is held to the standard it is served at: every walk-forward fold runs the production recipe and is scored held-out against honest baselines, and on live BTC at a 5-second horizon it shows no edge — which the product reports instead of hiding. A pre-registered edge study tests 60 label definitions under a protocol frozen before its deciding data existed.",
        highlights: [
            'Reconstructs the full Binance L2 order book with sequence-checked sync and automatic resync, and streams microprice, queue imbalance, Cont–Kukanov–Stoikov order-flow imbalance (1 s / 5 s / 30 s) and a 128-bin depth profile to the browser every 200 ms — all in event time, O(1) per event',
            "Two-axis market regime: a Gaussian HMM over 1-second bars for volatility state (calm → extreme, with hysteresis), and a trend called only while the drift's Newey–West t-statistic clears ±2 — feeding 18 signal rules, threshold alerts and event-driven backtests through one shared condition language",
            'Calibrated gradient boosting on 46 scale-free features with volatility-scaled triple-barrier labels, evaluated as served: every walk-forward fold runs the production recipe, embargoed by the label horizon, and is scored held-out against the class prior, a trailing prior and a logistic baseline. On live BTC at 5 s it does not beat both priors, and the UI says so',
            'A pre-registered edge study tests 60 label definitions (5–120 s horizons, three barrier widths, four floors) under a protocol frozen before the deciding data existed — only 7 days of bars collected after the freeze can decide, and the study refuses to run on fewer',
            'Engineered for a live feed: request p99 cut from 297 ms to 12.7 ms while a model retrains, by moving all model work off the event loop; a batching defect that silently dropped 22.6% of live fills found by measurement and fixed; 245 tests across pytest, Vitest and Playwright with a 90% coverage floor and WCAG 2.2 AA checks',
        ],
        tech: [
            'Python', 'FastAPI', 'scikit-learn', 'hmmlearn', 'Next.js 16', 'Three.js',
            'SHAP', 'NumPy', 'SciPy', 'SQLAlchemy', 'Alembic', 'Binance WebSocket API',
            'React 19', 'TypeScript', 'Tailwind CSS 4', 'React Three Fiber', 'GSAP',
            'zustand', 'TanStack Query', 'lightweight-charts',
            'pytest', 'hypothesis', 'Vitest', 'Playwright', 'Docker', 'Prometheus',
        ],
        metrics: [
            { label: 'Scale-Free Features', value: '46' },
            { label: 'Edge-Study Labels', value: '60' },
            { label: 'Tests · 3 Suites', value: '245' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'smart-contract-scanner',
        number: '07',
        title: 'Smart Contract Security Scanner',
        subtitle: 'AI Blockchain Vulnerability Analyzer',
        year: '2026',
        category: 'Web3',
        featured: true,
        oneLiner:
            'AI-powered vulnerability analysis for blockchain smart contracts across 6 networks.',
        description:
            'A full-stack security tool that audits Solidity smart contracts with LLM reasoning. It maps vulnerabilities line-by-line, scores contract risk, and proposes automated fixes — built for Dubai\u2019s DIFC Web3 ecosystem.',
        highlights: [
            'Full-stack scanner targeting Dubai\u2019s DIFC Web3 ecosystem with React 18 frontend and FastAPI backend',
            'Google Gemini 2.5 Flash LLM inference for line-level Solidity vulnerability mapping across 10+ categories',
            '0\u2013100 risk scoring engine with automated fix generation across 6 blockchain networks via Alchemy API',
        ],
        tech: [
            'Python', 'FastAPI', 'React 18', 'TypeScript',
            'Gemini 2.5 Flash', 'Docker', 'Alchemy API',
        ],
        metrics: [
            { label: 'Networks', value: '6' },
            { label: 'Vuln Classes', value: '10+' },
            { label: 'Risk Score', value: '0\u2013100' },
        ],
        image: null,
        links: {},
    },
    {
        slug: 'smart-city-traffic',
        number: '08',
        title: 'Smart City Traffic Management',
        subtitle: 'Multi-Agent Reinforcement Learning System',
        year: '2026',
        category: 'Reinforcement Learning',
        featured: true,
        oneLiner:
            'MARL system optimizing adaptive traffic signal control across a 16-intersection Dubai grid.',
        description:
            'A multi-agent reinforcement learning system that coordinates traffic signals across a 16-intersection grid. Decentralized agents learn adaptive policies, a coordination layer handles edge cases, and an explainable dashboard makes every decision auditable.',
        highlights: [
            'Decentralized Q-Learning and SARSA agents trained over 60,000 steps with 6-factor reward functions',
            '3-protocol Coordination Layer with Chaos Mode stress-testing sandstorm conditions and emergency preemption',
            'Real-time React 18 dashboard with live grid animations, Q-value XAI panels, and TOPSIS multi-criteria metrics',
        ],
        tech: [
            'Python', 'React 18', 'Vite', 'NumPy',
            'Pandas', 'TOPSIS',
        ],
        metrics: [
            { label: 'Intersections', value: '16' },
            { label: 'Training Steps', value: '60k' },
            { label: 'Protocols', value: '3' },
        ],
        image: null,
        links: {},
    },
]

/** Projects curated for the homepage horizontal showcase. */
export const featuredProjects = projects.filter((p) => p.featured)

/** Unique category labels, derived for the /projects filter chips. */
export const projectCategories = [
    'All',
    ...Array.from(new Set(projects.map((p) => p.category))),
]

/** Look up a single project by slug (used by detail pages). */
export const getProjectBySlug = (slug: string): Project | undefined =>
    projects.find((p) => p.slug === slug)
