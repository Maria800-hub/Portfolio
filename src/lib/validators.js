const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validate a single field. Returns an error string or ''. */
export function validateField(name, value) {
  const v = (value || '').trim()
  switch (name) {
    case 'name':
      if (!v) return 'Please enter your name.'
      if (v.length < 2) return 'Name must be at least 2 characters.'
      return ''
    case 'email':
      if (!v) return 'Please enter your email address.'
      if (!EMAIL_RE.test(v)) return 'Please enter a valid email address.'
      return ''
    case 'message':
      if (!v) return 'Please write a message.'
      if (v.length < 10) return 'Message must be at least 10 characters.'
      if (v.length > 2000) return 'Message must be under 2000 characters.'
      return ''
    default:
      return ''
  }
}

/** Validate the whole contact form. Returns { field: error } for invalid fields only. */
export function validateContact(values) {
  const errors = {}
  ;['name', 'email', 'message'].forEach((field) => {
    const err = validateField(field, values[field])
    if (err) errors[field] = err
  })
  return errors
}
