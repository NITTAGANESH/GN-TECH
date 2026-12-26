import { PHONE_PRIMARY_DISPLAY } from '../constants'

// Free, rule-based reply drafts: no AI service or API key. The owner edits
// the text and posts it on Google.
const TOPICS = [
  [/water|liquid/i, 'your water-damaged device'],
  [/data|recover/i, 'your data recovery'],
  [/screen|display/i, 'your screen repair'],
  [/battery|charger|adapter/i, 'your battery and charging needs'],
  [/ssd|ram|upgrade/i, 'your upgrade'],
  [/windows|office|install/i, 'your software installation'],
  [/hinge/i, 'your hinge repair'],
  [/laptop/i, 'your laptop'],
  [/desktop|computer|\bpc\b/i, 'your computer'],
]

const pick = (list, n) => list[n % list.length]

export function draftReply({ name = '', rating = 5, text = '' }, version = 0) {
  const who = name.trim().split(/\s+/)[0]
  const hello = who ? `Dear ${who[0].toUpperCase()}${who.slice(1)},` : 'Hello,'
  const topic = TOPICS.find(([re]) => re.test(text))?.[1]
  const sign = '— Ganesh, GN Tech Solutions'

  if (rating <= 3) {
    return [
      hello,
      pick([
        `Thank you for telling us. We are sorry your experience${topic ? ` with ${topic}` : ''} was not what you expected.`,
        `We are sorry to hear this${topic ? ` about ${topic}` : ''}, and we want to put it right.`,
      ], version),
      `Please call us on ${PHONE_PRIMARY_DISPLAY} so we can look into it and resolve it for you.`,
      sign,
    ].join('\n')
  }

  const thanks = pick([
    `Thank you so much for your ${rating}-star review!`,
    'Thank you for your kind words!',
    'We really appreciate you taking the time to review us.',
  ], version)
  const middle = [
    topic ? pick([`We are glad we could help with ${topic}.`, `It was a pleasure taking care of ${topic}.`], version) : 'We are glad you were happy with our service.',
    /price|cheap|budget|afford|cost/i.test(text) ? 'Fair pricing matters to us.' : '',
    /fast|quick|time|same day|hours/i.test(text) ? 'We always try to return devices quickly.' : '',
  ].filter(Boolean).join(' ')
  const bye = pick([
    'We look forward to serving you again.',
    'Do visit us again whenever you need any help.',
    'We are open 24 hours if you ever need us.',
  ], version)
  return [hello, `${thanks} ${middle}`, bye, sign].join('\n')
}
