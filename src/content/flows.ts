import type { Cadence, FlowDef } from '../types'
import { SCRIPTURE as S } from './scripture'

// Guided flows for each cadence. One generic engine (useReviewFlow) renders
// these step-by-step. Edit the steps/prompts/Scripture freely.

const DAILY: FlowDef = {
  cadence: 'daily',
  title: 'Daily Examen',
  subtitle: 'A few quiet minutes to review the day with God.',
  intro:
    'Slow down. Become aware that you are in God’s presence. This is not a performance review — it is a conversation with a Father who loves you.',
  introVerse: S.lam3_22_23,
  steps: [
    {
      kind: 'synthesis',
      id: 'daily-gratitude',
      field: 'gratitude',
      label: 'Gratitude',
      helper: 'Where did you receive good gifts today? Name them — large and small.',
      scripture: S.ps103_2_4,
    },
    {
      kind: 'synthesis',
      id: 'daily-consolation',
      field: 'consolation',
      label: 'Where did you see God?',
      helper: 'When today did you feel most alive, loving, or near to God? What drew you toward him?',
    },
    {
      kind: 'synthesis',
      id: 'daily-desolation',
      field: 'desolation',
      label: 'Where did you resist or wander?',
      helper: 'When did you feel pulled away — anxious, selfish, hurried, or cold? Name it honestly.',
    },
    {
      kind: 'synthesis',
      id: 'daily-repentance',
      field: 'repentance',
      label: 'Confess and receive grace',
      helper: 'Confess specifically. Then rest — there is no condemnation for those in Christ. Receive his mercy.',
      scripture: S.john1_1_9,
    },
    {
      kind: 'synthesis',
      id: 'daily-intention',
      field: 'intention',
      label: 'Intention for tomorrow',
      helper: 'What is one thing — one person, one step, one posture — you want to carry into tomorrow with God?',
    },
  ],
}

const WEEKLY: FlowDef = {
  cadence: 'weekly',
  title: 'Weekly Review',
  subtitle: 'Step back, take stock, and set the week before the Lord.',
  intro:
    'Take twenty unhurried minutes. The goal is not productivity but faithfulness — to see your week clearly and bring it to God.',
  introVerse: S.psalm139_23_24,
  steps: [
    {
      kind: 'reviewActions',
      id: 'weekly-actions',
      label: 'Open next actions',
      helper: 'Review what you committed to. Complete, carry over, or release each one.',
    },
    {
      kind: 'domainScores',
      id: 'weekly-scores',
      label: 'How is each domain, honestly?',
      helper: 'A quick gut-level 1–5 across the domains. Notice where your attention has and hasn’t gone.',
    },
    {
      kind: 'prompt',
      id: 'weekly-win',
      text: 'Where did you see God’s grace and faithfulness this week?',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'weekly-struggle',
      text: 'Where did you struggle, fall short, or feel stretched thin?',
      helper: 'Name it without spin. This is for your good, not your shame.',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'weekly-marriage-family',
      text: 'How are Taylor and Willow — and how is your heart toward them?',
      helper: 'Be specific. What do they each need from you this coming week?',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'weekly-sabbath',
      text: 'What is your plan for rest and Sabbath this week?',
      helper: 'Rest is trust. Decide now, before the week fills up.',
      scripture: S.mark2_27,
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'weekly-onething',
      text: 'What is the one most important thing for the week ahead?',
      helper: 'If you did only one thing well this week, what should it be?',
      input: 'text',
    },
    {
      kind: 'synthesis',
      id: 'weekly-prayer',
      field: 'intention',
      label: 'Prayer focus for the week',
      helper: 'Turn all of this into prayer. What will you ask God for?',
    },
  ],
}

const MONTHLY: FlowDef = {
  cadence: 'monthly',
  title: 'Monthly Review',
  subtitle: 'A wider look back and a recalibration forward.',
  intro:
    'Once a month, lift your eyes from the weekly grind. Look across all the domains and ask where God is leading.',
  introVerse: S.psalm1_2_3,
  steps: [
    {
      kind: 'domainScores',
      id: 'monthly-scores',
      label: 'Rate each domain for the month',
      helper: 'Where did you steward well? Where did a domain quietly go neglected?',
    },
    {
      kind: 'prompt',
      id: 'monthly-goals',
      text: 'How did you progress on your goals this month?',
      helper: 'Look honestly at what moved and what stalled, and why.',
      input: 'text',
    },
    {
      kind: 'domainLoop',
      id: 'monthly-focus',
      text: 'What is the one thing to attend to here next month?',
      helper: 'A brief focus for each domain. Leave blank any that need no change.',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'monthly-relationships',
      text: 'How are your most important relationships — Taylor, Willow, friends?',
      helper: 'Take the relational temperature. Who needs more of you next month?',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'monthly-finances',
      text: 'How are the finances — giving, spending, saving?',
      helper: 'A monthly glance keeps small things from becoming large ones.',
      scripture: S.prov3_9_10,
      input: 'text',
    },
    {
      kind: 'synthesis',
      id: 'monthly-gratitude',
      field: 'gratitude',
      label: 'Gratitude for the month',
      helper: 'Name the specific mercies of this month.',
    },
    {
      kind: 'synthesis',
      id: 'monthly-intention',
      field: 'intention',
      label: 'Theme and aim for next month',
      helper: 'If next month had a single word or aim, what would it be?',
    },
  ],
}

const QUARTERLY: FlowDef = {
  cadence: 'quarterly',
  title: 'Quarterly Review',
  subtitle: 'Recalibrate goals and discern the season.',
  intro:
    'Four times a year, step fully back. Ask what God is doing in this season and reset your goals across every domain.',
  introVerse: S.micah6_8,
  steps: [
    {
      kind: 'prompt',
      id: 'q-season',
      text: 'What season are you in, and what do you sense God doing in it?',
      helper: 'Name the season honestly — abundance, pressure, transition, waiting.',
      input: 'text',
    },
    {
      kind: 'domainScores',
      id: 'q-scores',
      label: 'Rate each domain for the quarter',
      helper: 'A wide-angle assessment of how you’ve stewarded each area.',
    },
    {
      kind: 'prompt',
      id: 'q-goalreview',
      text: 'Review last quarter’s goals. What was accomplished, and what wasn’t?',
      helper: 'Celebrate progress; release what no longer fits; learn from what stalled.',
      input: 'text',
    },
    {
      kind: 'domainLoop',
      id: 'q-goals',
      text: 'Set one focus or goal for this domain this quarter.',
      helper: 'One clear aim per domain. You can refine these into goals afterward.',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'q-calling',
      text: 'Are work, church, and calling rightly ordered — to love God and neighbor?',
      helper: 'Where might ambition, fear, or drift have pulled things out of order?',
      scripture: S.acts20_24,
      input: 'text',
    },
    {
      kind: 'synthesis',
      id: 'q-repentance',
      field: 'repentance',
      label: 'Repentance and realignment',
      helper: 'Where do you need to turn, and what grace do you need to receive?',
      scripture: S.john1_1_9,
    },
    {
      kind: 'synthesis',
      id: 'q-intention',
      field: 'intention',
      label: 'Prayer and aim for the quarter',
      helper: 'Bring the quarter ahead to God. What are you asking him for?',
    },
  ],
}

const ANNUAL: FlowDef = {
  cadence: 'annual',
  title: 'Annual Review',
  subtitle: 'A year in review, and a foundation renewed.',
  intro:
    'Once a year, take a long, prayerful look. Review the year that was, renew your foundation, and set your aim for the year ahead.',
  introVerse: S.acts20_24,
  steps: [
    {
      kind: 'prompt',
      id: 'annual-review',
      text: 'Looking back over the whole year — what marked it? Where did God meet you?',
      helper: 'Tell the story of the year. The highs, the valleys, the grace running through it.',
      input: 'text',
    },
    {
      kind: 'domainScores',
      id: 'annual-scores',
      label: 'Rate each domain for the year',
      helper: 'A full-year assessment. Where did you grow? Where did you neglect?',
    },
    {
      kind: 'domainLoop',
      id: 'annual-domain-review',
      text: 'In a sentence, how did you steward this domain this year?',
      helper: 'A brief honest summary for each area of your life.',
      input: 'text',
    },
    {
      kind: 'prompt',
      id: 'annual-foundation',
      text: 'Revisit your mission, values, and identity in Christ. What needs renewing?',
      helper: 'Open your Foundation page afterward to update your mission, values, and verse/word of the year.',
      input: 'text',
    },
    {
      kind: 'domainLoop',
      id: 'annual-aims',
      text: 'What is your aim for this domain in the coming year?',
      helper: 'One God-honoring aim per domain to carry into the new year.',
      input: 'text',
    },
    {
      kind: 'synthesis',
      id: 'annual-gratitude',
      field: 'gratitude',
      label: 'Gratitude for the year',
      helper: 'Count the specific mercies of the whole year.',
    },
    {
      kind: 'synthesis',
      id: 'annual-intention',
      field: 'intention',
      label: 'Verse, word, and prayer for the year ahead',
      helper: 'What is your verse and word for the coming year? Commit it to God in prayer.',
    },
  ],
}

export const FLOWS: Record<Cadence, FlowDef> = {
  daily: DAILY,
  weekly: WEEKLY,
  monthly: MONTHLY,
  quarterly: QUARTERLY,
  annual: ANNUAL,
}

export function getFlow(cadence: Cadence): FlowDef {
  return FLOWS[cadence]
}
