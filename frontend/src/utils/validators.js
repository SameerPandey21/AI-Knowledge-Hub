export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function validateLoginForm({ email, password }) {
  const errors = {}

  if (!email.trim()) {
    errors.email = 'Email is required.'
  } else if (!validateEmail(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!password) {
    errors.password = 'Password is required.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}

export function validateRegisterForm({ name, businessName, email, password }) {
  const errors = validateLoginForm({ email, password })

  if (!name.trim()) {
    errors.name = 'Full name is required.'
  }

  if (!businessName.trim()) {
    errors.businessName = 'Business name is required.'
  } else if (businessName.trim().length < 2) {
    errors.businessName = 'Business name is too short.'
  }

  return errors
}
