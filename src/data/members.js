// Keep each six-character key fixed when editing personal details. The keys are used in NFC URLs.
export const members = {
  'qw2799': {
    name: 'Kefan C.',
    role: 'Infra TA',
    period: 'Fall 2025 – Fall 2026',
    message: 'Not all persistence mechanisms are malicious. Some just really love NetDef.',
  },
  'rpjbeb': {
    name: 'Alex W.',
    role: 'Instructor (Manager Bear)',
    period: 'Fall 2026',
    message: 'Thank you for being our coffee supplier and a great manager bear!',
  },
  '8sn5np': {
    name: 'Ethan V.',
    role: 'Head TA (Mama Duck)',
    period: 'Spring 2022 – Spring 2026',
    message: 'Hello, Professor Viapiano! :D',
  },
  'x4pwqb': {
    name: 'Jared M.',
    role: 'Captain',
    period: 'Fall 2024 – Spring 2027',
    message: 'Aye, aye, Captain!',
  },
  '9ax9c3': {
    name: 'Blake T.',
    role: 'Infra TA',
    period: 'Since Spring 2022',
    message: 'Probably sticking around at UB for another decade… and is married to Claude code',
  },
  '6vq5qn': {
    name: 'Jay S.',
    role: 'Infra TA',
    period: 'Since Summer 2025',
    message: 'I still remember Rowan asking, “Do you make shoes?” when he heard your last name.',
  },
  '2agmac': {
    name: 'Will L.',
    role: 'Teaching Assistant',
    period: 'Fall 2026 – Spring 2027',
    message: 'The world needs more hacker ducks and cosplayers.',
  },
  'j8wm0c': {
    name: 'Sam D.',
    role: 'Teaching Assistant',
    period: 'Spring 2025 – Spring 2027',
    message: 'A fidget toy lover and a great grader.',
  },
  'fnt71v': {
    name: 'Erika W.',
    role: 'Teaching Assistant',
    period: 'Fall 2026 – Spring 2027',
    message: 'Can I have some points back for my topology because my subnet box is pink?',
  },
  '847cg1': {
    name: 'Rowan S.',
    role: 'Teaching Assistant (Professional Carry)',
    period: 'Spring 2026 - Fall 2026',
    message: 'The legend who took 23 credits in one semester and whos also on Vasus hit list forever',
  },
  'shksxj': {
    name: 'Tyler L.',
    role: 'Teaching Assistant',
    period: 'Fall 2026 – Spring 2027',
    message: 'Can you build a home lab in Minecraft?',
  },
  '9kjnbd': {
    name: 'Kevin P.',
    role: 'The Godfather',
    period: 'Since 2011',
    message: 'Thank you for building the foundation, keeping the lights on, and inspiring generations of students to carry the legacy forward.',
  },
  'g4wfy6': {
    name: 'Dave M.',
    role: 'The Founding Father',
    period: 'Since 2008',
    message: 'Thank you for planting the seed in 2008. What began as a competition grew into a community that continues to shape generations of cybersecurity professionals.',
  },
}

export function findMember(id) {
  const code = id?.trim().toLowerCase()
  return code && Object.hasOwn(members, code) ? members[code] : undefined
}
