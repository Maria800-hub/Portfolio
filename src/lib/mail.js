import site from '../config/site'

/** Opens a Gmail compose window in the browser (works without a desktop mail app). */
export const gmailCompose = ({ subject = '', body = '' } = {}) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
