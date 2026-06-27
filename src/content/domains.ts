import type { DomainDef, DomainId } from '../types'
import { SCRIPTURE as S } from './scripture'

// The 12 domains of stewardship. Authored content — revise the framing,
// questions, verses, and prompts freely. IDs are stable and used as keys.

export const DOMAINS: DomainDef[] = [
  {
    id: 'soul',
    title: 'Personal Spiritual Life',
    shortTitle: 'Soul',
    tagline: 'Abiding in Christ before anything else.',
    stewardshipQuestion: 'Am I walking with God, or merely working for him?',
    description:
      'Everything else flows from this. You cannot give what you have not received. Before you are a husband, father, or leader, you are a son who abides. Tend the root and the fruit follows.',
    accent: 'amber',
    anchorVerses: [S.john15_5, S.psalm1_2_3, S.gal2_20],
    examenPrompts: [
      'Where did I sense nearness to God this week — and where did I drift?',
      'Is my obedience flowing from delight and gratitude, or from duty and fear?',
      'What is God actually saying to me in his Word right now? Am I listening?',
      'Where am I performing for God rather than resting in what Christ has done?',
    ],
  },
  {
    id: 'husband',
    title: 'Husband to Taylor',
    shortTitle: 'Husband',
    tagline: 'Loving Taylor as Christ loved the church.',
    stewardshipQuestion: 'Am I laying my life down for Taylor, or asking her to serve mine?',
    description:
      'Your marriage is a living picture of the gospel. To love Taylor well is sacrificial, attentive, and unhurried — pursuing her heart, not just managing the household. Lead by serving.',
    accent: 'rose',
    anchorVerses: [S.eph5_25, S.eph5_28_29],
    examenPrompts: [
      'How did I actively pursue Taylor this week — her heart, not just logistics?',
      'Where was I selfish, passive, or distracted in our marriage?',
      'Does Taylor feel cherished and safe with me right now? How do I know?',
      'What burden is she carrying that I can lift this week?',
    ],
  },
  {
    id: 'father',
    title: 'Father to Willow',
    shortTitle: 'Father',
    tagline: 'Shepherding Willow’s heart and delighting in her.',
    stewardshipQuestion: 'Am I discipling Willow’s heart — and does she know I delight in her?',
    description:
      'Willow is four once. Discipleship happens in the ordinary moments — when you sit, walk, lie down, and rise. Aim at her heart, not just her behavior, and let her feel your delight.',
    accent: 'emerald',
    anchorVerses: [S.deut6_6_7, S.eph6_4],
    examenPrompts: [
      'How did I point Willow to Jesus this week — in word and in how I lived?',
      'Did I give her unhurried, delighted attention, or only fragments?',
      'Where did I provoke or exasperate her instead of shepherding gently?',
      'What is one rhythm of discipleship or play I want with her this week?',
    ],
  },
  {
    id: 'extended-family',
    title: 'Extended Family',
    shortTitle: 'Family',
    tagline: 'Honoring and staying present to family.',
    stewardshipQuestion: 'Am I honoring my parents and staying connected to family?',
    description:
      'Honoring father and mother does not end in adulthood. Stay present, initiate, and provide where needed — building a legacy of faith across generations.',
    accent: 'teal',
    anchorVerses: [S.ex20_12, S.tim1_5_8],
    examenPrompts: [
      'Whom in my extended family have I neglected to reach out to?',
      'How am I honoring my parents (and Taylor’s) in this season?',
      'Is there tension or distance I need to take a humble first step toward?',
      'What does faithful presence with family look like this month?',
    ],
  },
  {
    id: 'work',
    title: 'Work — Campus Outreach',
    shortTitle: 'Work',
    tagline: 'Laboring for the gospel in his strength.',
    stewardshipQuestion: 'Am I working heartily for the Lord, in his strength rather than my own?',
    description:
      'Ministry can quietly become about results, reputation, or restless striving. Labor as worship, knowing your work in the Lord is not in vain — and that fruitfulness comes from abiding.',
    accent: 'blue',
    anchorVerses: [S.col3_23_24, S.cor1_15_58],
    examenPrompts: [
      'Am I working from God’s approval, or for it?',
      'Where am I striving in my own strength instead of depending on the Spirit?',
      'Which students or staff need my prayer and intentional investment now?',
      'What is the most important thing only I can do in this work this week?',
    ],
  },
  {
    id: 'church',
    title: 'Church — Deacons',
    shortTitle: 'Church',
    tagline: 'Servant leadership among God’s people.',
    stewardshipQuestion: 'Am I leading the deacons with humility, care, and integrity?',
    description:
      'As chairman of the deacons at Kings Chapel, you are called to shepherd by serving — not domineering, not for gain, but as an example to the flock, full of the Spirit and wisdom.',
    accent: 'indigo',
    anchorVerses: [S.acts6_3, S.pet1_5_2_3],
    examenPrompts: [
      'Am I leading the deacons by serving them, or by managing them?',
      'Which needs in the body are going unseen or unmet right now?',
      'Where do I need to follow up, decide, or have a courageous conversation?',
      'Am I praying for the church I serve, or only working for it?',
    ],
  },
  {
    id: 'finances',
    title: 'Finances',
    shortTitle: 'Finances',
    tagline: 'Faithful stewardship and cheerful generosity.',
    stewardshipQuestion: 'Am I a wise, generous steward of what God has entrusted to me?',
    description:
      'It is all God’s, held in open hands. Honor him with the firstfruits, live within wise limits, and give cheerfully — money is a tool for love and worship, not a measure of worth.',
    accent: 'lime',
    anchorVerses: [S.prov3_9_10, S.cor2_9_7],
    examenPrompts: [
      'Are we giving generously and cheerfully, or anxiously and minimally?',
      'Where is money revealing fear, comparison, or misplaced trust in my heart?',
      'Are we living within wise limits and saving with foresight?',
      'What is one financial decision or conversation I’ve been avoiding?',
    ],
  },
  {
    id: 'friendships',
    title: 'Friendships',
    shortTitle: 'Friends',
    tagline: 'Brotherhood, accountability, and sharpening.',
    stewardshipQuestion: 'Am I pursuing real friendship — known, sharpened, and accountable?',
    description:
      'A man was not meant to walk alone. Pursue brothers who will sharpen you, know your struggles, and call you up. This takes initiative and honesty, especially when life is full.',
    accent: 'orange',
    anchorVerses: [S.prov27_17, S.eccl4_9_10],
    examenPrompts: [
      'Who truly knows me right now — my real struggles, not just my updates?',
      'Whom have I been meaning to call, encourage, or pursue?',
      'Where am I isolating myself instead of inviting brothers in?',
      'Who is sharpening me, and whom am I helping to sharpen?',
    ],
  },
  {
    id: 'health',
    title: 'Health & Body',
    shortTitle: 'Health',
    tagline: 'Stewarding the body for the long obedience.',
    stewardshipQuestion: 'Am I caring for my body so I can serve faithfully for decades?',
    description:
      'Your body is a temple of the Spirit and the instrument of your service. Sleep, movement, and food are not vanity but stewardship — tended for the sake of those you love and serve.',
    accent: 'cyan',
    anchorVerses: [S.cor1_6_19_20, S.tim1_4_8],
    examenPrompts: [
      'Am I sleeping, moving, and eating in a way that honors God and sustains me?',
      'Where is fatigue or neglect of my body affecting how I love and lead?',
      'What is one small, sustainable step toward health this week?',
      'Am I treating my body as a gift to steward or a thing to ignore?',
    ],
  },
  {
    id: 'rest',
    title: 'Rest & Sabbath',
    shortTitle: 'Rest',
    tagline: 'Trusting God enough to stop.',
    stewardshipQuestion: 'Am I keeping rhythms of rest, worship, and play?',
    description:
      'Sabbath is a weekly declaration that the world is held by God, not by you. Rest, play, and worship are acts of trust. The Sabbath was made for man — receive it as gift, not guilt.',
    accent: 'violet',
    anchorVerses: [S.ex20_8_10, S.mark6_31, S.mark2_27],
    examenPrompts: [
      'Did I actually rest this week, or just stop working when exhausted?',
      'What restores me — and am I making room for it, or crowding it out?',
      'Where is hurry stealing my joy, presence, and trust in God?',
      'What would a genuine Sabbath look like this week?',
    ],
  },
  {
    id: 'growth',
    title: 'Personal Growth',
    shortTitle: 'Growth',
    tagline: 'Growing in wisdom and Christlike character.',
    stewardshipQuestion: 'Am I growing in wisdom and character, or quietly coasting?',
    description:
      'The wise keep increasing in learning. Pursue growth in knowledge, skill, and above all character — supplementing faith with virtue, self-control, and love. Aim to be more like Christ a year from now.',
    accent: 'fuchsia',
    anchorVerses: [S.prov1_5, S.pet2_1_5_7],
    examenPrompts: [
      'What am I learning right now, and how is it forming me?',
      'Which Christlike virtue is God inviting me to grow in this season?',
      'Where am I coasting on old strengths instead of pressing forward?',
      'What is one book, skill, or practice I want to pursue?',
    ],
  },
  {
    id: 'mission',
    title: 'Mission & Calling',
    shortTitle: 'Mission',
    tagline: 'Stewarding one life for God’s glory.',
    stewardshipQuestion: 'Am I living on purpose, finishing the course God set before me?',
    description:
      'You have one life and a course to finish. Created in Christ for good works prepared beforehand, your aim is to testify to the gospel of grace — to do justice, love mercy, and walk humbly with your God.',
    accent: 'amber',
    anchorVerses: [S.eph2_10, S.acts20_24, S.micah6_8],
    examenPrompts: [
      'Am I living toward the purpose God has given me, or just reacting to demands?',
      'If this year were my course to finish, am I running it faithfully?',
      'Where is my life out of step with what I say matters most?',
      'What is God calling me toward that requires boldness right now?',
    ],
  },
]

export const DOMAIN_BY_ID: Record<DomainId, DomainDef> = DOMAINS.reduce(
  (acc, d) => {
    acc[d.id] = d
    return acc
  },
  {} as Record<DomainId, DomainDef>,
)

export function getDomain(id: DomainId): DomainDef {
  return DOMAIN_BY_ID[id]
}

// Map a domain accent token to Tailwind classes (kept here so JIT sees them).
export const ACCENT_CLASSES: Record<string, { tile: string; dot: string; text: string }> = {
  amber: { tile: 'bg-amber-50 border-amber-200', dot: 'bg-amber-400', text: 'text-amber-700' },
  rose: { tile: 'bg-rose-50 border-rose-200', dot: 'bg-rose-400', text: 'text-rose-700' },
  emerald: { tile: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-400', text: 'text-emerald-700' },
  teal: { tile: 'bg-teal-50 border-teal-200', dot: 'bg-teal-400', text: 'text-teal-700' },
  blue: { tile: 'bg-blue-50 border-blue-200', dot: 'bg-blue-400', text: 'text-blue-700' },
  indigo: { tile: 'bg-indigo-50 border-indigo-200', dot: 'bg-indigo-400', text: 'text-indigo-700' },
  lime: { tile: 'bg-lime-50 border-lime-200', dot: 'bg-lime-400', text: 'text-lime-700' },
  orange: { tile: 'bg-orange-50 border-orange-200', dot: 'bg-orange-400', text: 'text-orange-700' },
  cyan: { tile: 'bg-cyan-50 border-cyan-200', dot: 'bg-cyan-400', text: 'text-cyan-700' },
  violet: { tile: 'bg-violet-50 border-violet-200', dot: 'bg-violet-400', text: 'text-violet-700' },
  fuchsia: { tile: 'bg-fuchsia-50 border-fuchsia-200', dot: 'bg-fuchsia-400', text: 'text-fuchsia-700' },
}

export function accentOf(accent: string) {
  return ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.amber
}
