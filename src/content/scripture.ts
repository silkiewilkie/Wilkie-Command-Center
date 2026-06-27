import type { VerseRef } from '../types'

// Shared Scripture constants (ESV), pasted inline so the app needs no Bible API
// and works offline forever. Add or revise freely — these are just data.

const v = (reference: string, text: string): VerseRef => ({ reference, text, translation: 'ESV' })

export const SCRIPTURE = {
  // Soul / abiding
  john15_5: v(
    'John 15:5',
    'I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.',
  ),
  psalm1_2_3: v(
    'Psalm 1:2–3',
    'But his delight is in the law of the LORD, and on his law he meditates day and night. He is like a tree planted by streams of water that yields its fruit in its season, and its leaf does not wither. In all that he does, he prospers.',
  ),
  psalm139_23_24: v(
    'Psalm 139:23–24',
    'Search me, O God, and know my heart! Try me and know my thoughts! And see if there be any grievous way in me, and lead me in the way everlasting!',
  ),
  lam3_22_23: v(
    'Lamentations 3:22–23',
    'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.',
  ),
  gal2_20: v(
    'Galatians 2:20',
    'I have been crucified with Christ. It is no longer I who live, but Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me.',
  ),

  // Husband
  eph5_25: v(
    'Ephesians 5:25',
    'Husbands, love your wives, as Christ loved the church and gave himself up for her.',
  ),
  eph5_28_29: v(
    'Ephesians 5:28–29',
    'In the same way husbands should love their wives as their own bodies. He who loves his wife loves himself. For no one ever hated his own flesh, but nourishes and cherishes it, just as Christ does the church.',
  ),

  // Father
  deut6_6_7: v(
    'Deuteronomy 6:6–7',
    'And these words that I command you today shall be on your heart. You shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you lie down, and when you rise.',
  ),
  eph6_4: v(
    'Ephesians 6:4',
    'Fathers, do not provoke your children to anger, but bring them up in the discipline and instruction of the Lord.',
  ),

  // Extended family
  ex20_12: v(
    'Exodus 20:12',
    'Honor your father and your mother, that your days may be long in the land that the LORD your God is giving you.',
  ),
  tim1_5_8: v(
    '1 Timothy 5:8',
    'But if anyone does not provide for his relatives, and especially for members of his household, he has denied the faith and is worse than an unbeliever.',
  ),

  // Work
  col3_23_24: v(
    'Colossians 3:23–24',
    'Whatever you do, work heartily, as for the Lord and not for men, knowing that from the Lord you will receive the inheritance as your reward. You are serving the Lord Christ.',
  ),
  cor1_15_58: v(
    '1 Corinthians 15:58',
    'Therefore, my beloved brothers, be steadfast, immovable, always abounding in the work of the Lord, knowing that in the Lord your labor is not in vain.',
  ),

  // Church / deacons
  acts6_3: v(
    'Acts 6:3',
    'Therefore, brothers, pick out from among you seven men of good repute, full of the Spirit and of wisdom, whom we will appoint to this duty.',
  ),
  pet1_5_2_3: v(
    '1 Peter 5:2–3',
    'Shepherd the flock of God that is among you, exercising oversight, not under compulsion, but willingly, as God would have you; not for shameful gain, but eagerly; not domineering over those in your charge, but being examples to the flock.',
  ),

  // Finances
  prov3_9_10: v(
    'Proverbs 3:9–10',
    'Honor the LORD with your wealth and with the firstfruits of all your produce; then your barns will be filled with plenty, and your vats will be bursting with wine.',
  ),
  cor2_9_7: v(
    '2 Corinthians 9:7',
    'Each one must give as he has decided in his heart, not reluctantly or under compulsion, for God loves a cheerful giver.',
  ),

  // Friendships
  prov27_17: v('Proverbs 27:17', 'Iron sharpens iron, and one man sharpens another.'),
  eccl4_9_10: v(
    'Ecclesiastes 4:9–10',
    'Two are better than one, because they have a good reward for their toil. For if they fall, one will lift up his fellow. But woe to him who is alone when he falls and has not another to lift him up!',
  ),

  // Health / body
  cor1_6_19_20: v(
    '1 Corinthians 6:19–20',
    'Or do you not know that your body is a temple of the Holy Spirit within you, whom you have from God? You are not your own, for you were bought with a price. So glorify God in your body.',
  ),
  tim1_4_8: v(
    '1 Timothy 4:8',
    'For while bodily training is of some value, godliness is of value in every way, as it holds promise for the present life and also for the life to come.',
  ),

  // Rest / Sabbath
  ex20_8_10: v(
    'Exodus 20:8–10',
    'Remember the Sabbath day, to keep it holy. Six days you shall labor, and do all your work, but the seventh day is a Sabbath to the LORD your God.',
  ),
  mark6_31: v(
    'Mark 6:31',
    'And he said to them, "Come away by yourselves to a desolate place and rest a while." For many were coming and going, and they had no leisure even to eat.',
  ),
  mark2_27: v('Mark 2:27', 'And he said to them, "The Sabbath was made for man, not man for the Sabbath."'),

  // Growth
  prov1_5: v('Proverbs 1:5', 'Let the wise hear and increase in learning, and the one who understands obtain guidance.'),
  pet2_1_5_7: v(
    '2 Peter 1:5–7',
    'For this very reason, make every effort to supplement your faith with virtue, and virtue with knowledge, and knowledge with self-control, and self-control with steadfastness, and steadfastness with godliness, and godliness with brotherly affection, and brotherly affection with love.',
  ),

  // Mission / calling
  eph2_10: v(
    'Ephesians 2:10',
    'For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them.',
  ),
  acts20_24: v(
    'Acts 20:24',
    'But I do not account my life of any value nor as precious to myself, if only I may finish my course and the ministry that I received from the Lord Jesus, to testify to the gospel of the grace of God.',
  ),
  micah6_8: v(
    'Micah 6:8',
    'He has told you, O man, what is good; and what does the LORD require of you but to do justice, and to love kindness, and to walk humbly with your God?',
  ),

  // Examen / grace
  john1_1_9: v(
    '1 John 1:9',
    'If we confess our sins, he is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.',
  ),
  ps103_2_4: v(
    'Psalm 103:2–4',
    'Bless the LORD, O my soul, and forget not all his benefits, who forgives all your iniquity, who heals all your diseases, who redeems your life from the pit, who crowns you with steadfast love and mercy.',
  ),
} as const
