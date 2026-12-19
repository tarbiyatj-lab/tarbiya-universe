/* Everything you are likely to edit lives here: links, map layout, what cartoon Tarbiya says. */

export const LINKS = {
  classic: 'https://tarbiya-pm-portfolio.vercel.app/',
  azaadi: 'https://ai.studio/apps/8779f064-6bbb-4c2a-902a-7927cfefa7a1',
  proddaily: 'https://proddaily.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/tarbiyajamil',
  github: 'https://github.com/tarbiyatj-lab',
  email: 'mailto:tarbiya.jamil@hec.edu',
  cv: '/Tarbiya_Jamil_CV.pdf',
  cvRequest: 'mailto:tarbiya.jamil@hec.edu?subject=Could%20you%20send%20me%20your%20CV%3F',
}

// wide = desktop map position, tall = phone map position (world units, hub is 0,0)
export const ISLANDS = [
  { id: 'hub', name: 'Tarbiya', color: '#FFD45C', edge: '#E09A1B', wide: [0, 0], tall: [0, 0], seed: 3 },
  { id: 'azaadi', name: 'Azaadi', color: '#FFA9BD', edge: '#DE6F8B', wide: [-1480, -560], tall: [-620, -800], seed: 11,
    hello: 'Pick something scary and hit the mic. Azaadi does the translating.' },
  { id: 'proddaily', name: 'ProdDaily', color: '#FFC53D', edge: '#D9901A', wide: [0, -1130], tall: [0, -1440], seed: 23,
    hello: "That screen is the real app, not a screenshot. Click it and drive." },
  { id: 'gatekeeper', name: 'Gatekeeper', color: '#C3ABFA', edge: '#8A69D6', wide: [1480, -560], tall: [620, -650], seed: 31,
    hello: 'Meet Viv, Tara and Thea. Click one, or press the red button.' },
  { id: 'payrail', name: 'PayRail', color: '#A6DD5C', edge: '#6BA52C', wide: [1480, 590], tall: [620, 800], seed: 47,
    hello: 'Nineteen partners want in. Press the button and watch fifteen drop.' },
  { id: 'splitlane', name: 'Split-Lane', color: '#FF9A76', edge: '#D7623C', wide: [0, 1150], tall: [0, 1260], seed: 59,
    hello: 'Four small games here. Start with the slow AI.' },
  { id: 'sahaay', name: 'Sahaay', color: '#93D2FF', edge: '#4E97CF', wide: [-1480, 590], tall: [-620, 800], seed: 71,
    hello: 'Drag across the clinics to switch them on. My contact details are on the pier.' },
]
export const byId = Object.fromEntries(ISLANDS.map((i) => [i.id, i]))
// The guided route, strongest projects first. Next and Previous follow this order.
export const TOUR = ['azaadi', 'proddaily', 'gatekeeper', 'payrail', 'splitlane', 'sahaay']

// Every project had a different job to do. goal = short label, how = what AI did, worth = what it gave.
export const GOALS = {
  azaadi: { what: 'my voice app for money', goal: 'Access to investing', how: 'AI helped me turn fintech know-how into a working voice app.', worth: 'Anyone can just ask.' },
  proddaily: { what: 'my daily product teardown', goal: 'Learning', how: 'AI takes one product apart for me every day.', worth: 'I keep up, and my product prep gets done.' },
  gatekeeper: { what: 'my AI chief of staff', goal: 'Productivity', how: 'Three AI agents plan, draft and check my work.', worth: 'My day fits into two short reviews.' },
  payrail: { what: 'how I picked 4 of 19', goal: 'Better decisions', how: 'An LLM scores every payment partner the same way.', worth: 'We knew which 4 of 19 to call.' },
  splitlane: { what: 'how I fixed a slow bank AI', goal: 'Customer experience', how: 'A bank’s AI assistant was slow, so I found out why.', worth: 'Customers got answers 25% faster.' },
  sahaay: { what: 'what 40 interviews taught me', goal: 'Finding the need', how: 'No AI in this one. I talked to 40 people first.', worth: 'A business model built on real needs.' },
}
export const ROUTES = [
  ['hub', 'azaadi'], ['hub', 'proddaily'], ['hub', 'gatekeeper'], ['hub', 'payrail'], ['hub', 'splitlane'], ['hub', 'sahaay'],
  ['azaadi', 'proddaily'], ['proddaily', 'gatekeeper'], ['gatekeeper', 'payrail'], ['payrail', 'splitlane'], ['splitlane', 'sahaay'], ['sahaay', 'azaadi'],
]

/* One site, three front doors: /  /travel  /games. Same islands, different opening and quest. */
const path = window.location.pathname
export const MODE = path.startsWith('/travel') ? 'travel' : path.startsWith('/games') ? 'games' : 'home'
const ALL = {
  home: {
    greeting: "Hi, I'm Tarbiya. Well, the cartoon one. I spent 10+ years engineering bank and payment software, and now I'm moving into product. Here are six things I've worked on. Each one has something to play with, so go ahead and press things.",
    place: 'Available now, open to relocating',
    quest: ['azaadi', 'gatekeeper', 'payrail', 'splitlane'], questName: 'Play 4 projects', short: 'Play 4', stamp: 'played',
    done: 'You played all four. Thanks for pressing things.',
  },
  travel: {
    greeting: "Hi, I'm Tarbiya, your cartoon guide. I spent 10+ years engineering payments and banking, and now I'm moving into product. Four stops today: a voice app, AI ops, partners and customer experience. Passport ready?",
    place: 'Available now, ready to move, Bangkok included',
    quest: ['azaadi', 'gatekeeper', 'payrail', 'splitlane'], questName: 'Collect 4 passport stamps', stamp: 'stamped',
    done: 'Passport full. Thanks for travelling with me.',
  },
  games: {
    greeting: "Hi, I'm Tarbiya. Player one is you. I spent 10+ years engineering bank software, and now I'm moving into product. There are four broken things on this map. Fix them all and something silly happens.",
    place: 'Available now, open to relocating',
    quest: ['proddaily', 'gatekeeper', 'payrail', 'splitlane'], questName: 'Quest: fix 4 broken things', stamp: 'cleared',
    done: 'Quest cleared. No loot boxes, I promise.',
  },
}
export const FRONT = ALL[MODE]
export const GREETING = { text: FRONT.greeting, start: true }

export const SUMMARY = {
  line: '10+ years as an engineer, mostly in banking and payments, then an HEC Paris MBA, now moving into product.',
  roles: [
    ['Worldline', 'Project Manager MBA Intern (Product & GTM Strategy)', '2026'],
    ['KBC', 'Senior Software Engineer & Project Lead', '2022 to 2025'],
    ['DXC Technology', 'Technical Lead', '2021 to 2022'],
    ['Mindtree, for American Express', 'Module Lead', '2019 to 2021'],
    ['Wipro', 'Senior Project Engineer', '2014 to 2019'],
  ],
  wins: [
    ['25% faster', 'answers from KBC’s AI assistant, CSAT up 8%'],
    ['20% below', 'the first ask, in a Worldline partner renegotiation I backed with data'],
    ['62% adoption', 'of mosAIc, my AI news feed, across my HEC MBA cohort'],
    ['31% less', 'tracked food spoilage, after we mapped expiry dates at DXC'],
    ['1st place', 'at the Worldline x HEC MBA Hackathon'],
  ],
}

// The "How I decided" card on each island.
export const WHY = {
  azaadi: { proof: 'Live', sub: 'voice-first, built end to end', rows: [
    ['Problem', 'People freeze on money words, not on charts.'],
    ['Options', 'A faster voice that says anything, or a slower one that checks itself first.'],
    ['My call', 'Check first. Hard rules protect your safety buffer, and it explains without advising. Then it has to say all that quickly.'],
    ['Result', 'A live app on Google AI Studio that you can try today.'] ] },
  proddaily: { proof: 'Live', sub: 'one product taken apart a day', rows: [
    ['Problem', 'You can read about products all day and still not know how one works.'],
    ['Options', 'Another feed to skim, or one product a day done properly.'],
    ['My call', 'One a day, then a 60-second recall drill, because reading isn’t the same as knowing.'],
    ['Result', 'Live on Vercel. It follows mosAIc, my AI news feed, which 62% of my HEC MBA cohort adopted.'] ] },
  gatekeeper: { proof: '2 reviews a day', sub: '15 to 20 minutes each, and I approve everything', rows: [
    ['Problem', 'AI agents forget rules, and they sound just as sure when they’re wrong.'],
    ['Options', 'Write longer prompts, or stop trusting prompts.'],
    ['My call', 'Move the rules into code. Six scripts check the work, and the auditor can’t edit what it audits.'],
    ['Result', '85 old scripts became 8 tools, and daily quotas were dropped for quality.'] ] },
  payrail: { proof: '20% below first ask', sub: 'the renegotiation my scoring supported', rows: [
    ['Problem', 'Nineteen payment partners, five European regions, limited engineering time.'],
    ['Options', 'Judge them one by one in meetings, or score them all the same way.'],
    ['My call', 'Build an LLM scoring tool that compares merchant volume, technical effort and fees.'],
    ['Result', '70% of the commercial value sat with 4 partners. That gave leadership the data to negotiate.'] ] },
  splitlane: { proof: '25% faster', sub: 'answers, and CSAT up 8%', rows: [
    ['Problem', 'KBC’s AI assistant slowed down at peak hours, and customers dropped off.'],
    ['Options', 'Keep tuning the AI, or check what it was waiting for.'],
    ['My call', 'Pull the SQL logs with engineering. Branch work and the assistant were competing for the same tables, so we separated them.'],
    ['Result', 'Together with better intent recognition: 25% faster responses, CSAT up 8%.'] ] },
  sahaay: { proof: '40 interviews', sub: 'with doctors and patients, first-hand', rows: [
    ['Problem', 'Eldercare records pass through many hands, and trust gets lost on the way.'],
    ['Options', 'Start from an idea, or start from the people living with it.'],
    ['My call', 'Run 40 doctor and patient interviews, then design a shared ledger that several parties can verify.'],
    ['Result', 'A business model for 70 facilities and €3.6M in recurring revenue. It’s a model, not a launched company.'] ] },
}

export const AGENTS = [
  { id: 'plan', name: 'Viv', role: 'Chief of staff', long: 'Venture, Intelligence & Vision',
    rows: [['The job', 'Plan my day and prepare the work.'], ['What I get', 'One table, with everything ready for a yes or a no.'], ['Not allowed to', 'Send anything without my approval.']] },
  { id: 'comms', name: 'Tara', role: 'Study and comms', long: 'Task, Academic & Response Assistant',
    rows: [['The job', 'Coursework, PM Club and urgent replies, while Viv gets on with the rest.'], ['What I get', 'Drafts that already know what Viv knows, because they share a memory.'], ['Not allowed to', 'Touch anything Viv has open.']] },
  { id: 'qa', name: 'Thea', role: 'Read-only auditor', long: 'Truth, Health & Evaluation Auditor',
    rows: [['The job', 'Score the other two.'], ['What I get', 'A score, and three suggested changes at most.'], ['Not allowed to', 'Edit a single thing.']] },
]
export const ROADMAP = [
  ['v1', 'One long playbook', 'The agents had to remember every rule.'],
  ['v2', 'Specialist roles', 'The work was split up, with a separate audit role.'],
  ['v3', 'Daily quotas', 'It aimed for volume. I dropped that.'],
  ['v4, live', 'Viv, Tara and Thea', 'Rules moved into code. Six gates, 8 tools.'],
  ['Next', 'Let the scores decide', 'Thea’s first-pass score picks what changes.'],
]

export const PROMPTS = [
  { id: 'lag', chip: 'Throw a lagging AI problem at me' },
  { id: 'vendors', chip: 'How do you cut 19 payment vendors without burning out engineers?' },
  { id: 'apps', chip: 'Show me your live shipped AI apps' },
  { id: 'why', chip: 'Why hire an engineer-turned-PM?' },
]

// Matched top to bottom. `go` is the island to fly to once the line is finished.
export const ANSWERS = [
  { id: 'mosaic', match: /\bmosaic|\bnews|\badopt/,
    text: "mosAIc is my AI news feed, and 62% of my HEC MBA cohort adopted it. People don't adopt things to be polite, so that number makes me happy." },
  { id: 'hackathon', go: 'payrail', match: /\bhackathon|\bwin\b|\bwon\b|\baward|\bprize/,
    text: "First place at the Worldline x HEC MBA Hackathon, for a recurring payments growth strategy across European eCommerce. The payments island has the rest of that story." },
  { id: 'goals', start: true, match: /\bgoals?\b|\buse ai|\busing ai|\bused ai|\bvalue\b/,
    text: "Every project had a different job. Azaadi opens up investing, ProdDaily keeps me learning, Gatekeeper gives me my day back, PayRail makes a decision easier, and Split-Lane fixes what customers feel. Sahaay started with listening." },
  { id: 'games', match: /\bgames?\b|\bgaming|\bplay|\bfun\b|\bhobb|\bwrit|\bpoet|\boutside/,
    text: "I built Health in Hand, a fitness app that worked like a game, and it won best final year project at university. I'm also a published poet and short story writer. You're standing inside what happens when you mix those with a payments engineer." },
  { id: 'travel', go: 'payrail', also: 'splitlane', match: /\btravel|\bhotel|\bagoda|\bbooking|\btrip/,
    text: "I haven't worked in travel yet, so here's what carries over: choosing partners with data, and fixing the thing customers feel at peak hours. Partners first, then customer experience." },
  { id: 'lag', go: 'splitlane', match: /\blag|\bslow|\blatenc|\bspeed|\bkate|\bkbc|\bbank|\bdatabase|\bsql\b|\bperform|\bqueue|\barchitect/,
    text: "At KBC, our AI assistant got slow at peak hours. Looked like an AI problem. Wasn't. Branch staff and the bot were fighting over the same database table. We gave each one its own lane: 25% faster answers, CSAT up 8%. Come pop the hood." },
  { id: 'vendors', go: 'payrail', match: /\bvendor|\b19|\bpayment|\bworldline|\bfintech|\bpos\b|\bfees?\b|\bpartner|\bnegotiat|\bprioriti|\bburn ?out/,
    text: "By not asking engineers to integrate 19 of anything. I built an LLM scoring engine first. 70% of the commercial value sat with 4 providers, which supported a renegotiation 20% below the first ask. The cheapest integration is the one you never start." },
  { id: 'why', go: 'azaadi', also: 'splitlane', match: /\bwhy (should|hire|you)|\bhire|\bengineer|\bstrength|\bdifferent|\bbackground|\bexperience|\bhec|\bmba|\btechnical/,
    text: "Because I know what I'm asking for. I wrote production code for a decade before I started writing specs, so I can tell a two-day job from a two-month one. And sometimes I'll tell you the AI feature you want is really a database fix. Start with Azaadi, which I built end to end." },
  { id: 'agents', go: 'gatekeeper', match: /\bagent|\bviv\b|\btara\b|\bthea\b|\broadmap|\bhallucinat|\brobot|\bguard ?rail|\bqa\b|\bsafe|\btrust|\binbox|\bcalendar|\bschedul|\bgatekeeper|\beval/,
    text: "Meet Viv, Tara and Thea. Viv plans, Tara handles the messages, Thea only gets to audit. Then six plain code checks stand between them and the send button. Try to sneak something past." },
  { id: 'proddaily', go: 'proddaily', match: /\bproddaily|\bprod daily|\bproduct sense|\bteardown|\blearn/,
    text: "ProdDaily takes one product apart every day, so you get sharper in the time it takes to finish a coffee. It's live, and it's running on the next island. Go press things." },
  { id: 'apps', go: 'azaadi', also: 'proddaily', match: /\bapps?\b|\blive\b|\bship|\bdemo|\bazaadi|\bvoice|\bbuild|\bbuilt|\bportfolio|\bproduct|\bmoney|\bfinanc/,
    text: "Two of them, both live. Azaadi explains money out loud, like a friend who happens to know tax. ProdDaily takes one product apart every day. First stop, Azaadi. Please try to break it." },
  { id: 'health', go: 'sahaay', match: /\bhealth|\bclinic|\bdoctor|\bpatient|\belder|\bsahaay|\binterview|\bresearch|\bdiscover|\buser/,
    text: "For Sahaay I talked to 40 doctors and patients first-hand, then built the business around a trust ledger. The plan covers 70 clinics and €3.6M recurring. Come switch them on." },
  { id: 'leap', go: 'splitlane', match: /\bbug|\bleap|\bfeb|\bamex|\bamerican express|\bedge ?case|\bbirthday/,
    text: "My favourite bug: an AMEX calendar that didn't believe in February 29th, so leap-day cardholders got no birthday rewards. I found it. There's a button on the next island that breaks it again." },
  { id: 'where', links: true, match: /\bwhere|\blocat|\brelocat|\bremote|\bvisa|\bmove|\beurope|\buk\b|\blondon|\bdubai|\bbangkok|\basia|\bmena|\bavailable|\bstart|\bnotice/,
    text: "I'm available right now and open to relocating. I've already built my career across India and Europe. Email me and we'll talk details." },
  { id: 'contact', links: true, match: /\bcontact|\bemail|\bmail|\blinkedin|\bgithub|\bcv\b|\bresume|\bcall|\btalk|\bmeet|\breach/,
    text: "Easy, it's all right here. The real me answers these." },
  { id: 'pay', links: true, match: /\bsalary|\bmoney do you want|\bcompensation|\bpay\b|\bday rate/,
    text: "That's one for the real Tarbiya. Email her and she'll give you a straight answer." },
  { id: 'weak', match: /\bweak|\bfail|\bworst|\bmistake/,
    text: "I open the hood even when nobody asked. Give me a dashboard and I'll ask to see the query. It's slower on day one and much faster by day ten." },
  { id: 'hi', match: /^(hi|hey|hello|yo|salut|hola|bonjour|salam|namaste)\b|how are you|who are you|your name/,
    text: "Hello! I'm the cartoon of a product manager who used to be an engineer. Throw me a problem, or click one of the questions below if you're feeling shy." },
  { id: 'real', match: /\bare you (real|an? (ai|bot|llm))|\bchatgpt|\bclaude|\bgemini|\bmodel/,
    text: "Honest answer: I'm a drawing with a very good script. No model behind me, so no hallucinations either. For anything off-script, email the human." },
]
export const FALLBACK = {
  text: "That one's not in my script, and I'd rather say so than make something up. The real Tarbiya would love it though: tarbiya.jamil@hec.edu. Or ask me about slow AI, vendors, agents or my apps.",
}
export const findAnswer = (q) => {
  const s = q.toLowerCase().trim()
  return ANSWERS.find((a) => a.match.test(s)) || FALLBACK
}
