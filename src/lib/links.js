import { profile } from '../data/portfolio'

// Opens Gmail's web compose in a new tab — reliable even when no desktop
// mail client (Apple Mail / Outlook) is configured, which is when plain
// `mailto:` links silently do nothing.
export const gmailComposeUrl = (subject = '', body = '') => {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}
