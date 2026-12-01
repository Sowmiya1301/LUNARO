const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cleanEmail = (v) => (typeof v === "string" ? v.trim().toLowerCase() : "");

function passwordErrors(password) {
  const errors = [];
  if (password.length < 8)
    errors.push("password must be at least 8 characters");
  // bcrypt silently ignores everything after 72 bytes
  if (Buffer.byteLength(password) > 72)
    errors.push("password is too long (72 bytes max)");
  return errors;
}

export function validateRegister(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = cleanEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";
  const errors = [];

  if (name.length < 2) errors.push("name must be at least 2 characters");
  if (name.length > 60) errors.push("name must be 60 characters or fewer");
  if (!EMAIL_RE.test(email) || email.length > 254)
    errors.push("please enter a valid email");
  errors.push(...passwordErrors(password));

  return { errors, data: { name, email, password } };
}

export function validateLogin(body) {
  const email = cleanEmail(body.email);
  const password = typeof body.password === "string" ? body.password : "";
  const errors = [];
  if (!email || !password) errors.push("email and password are required");
  return { errors, data: { email, password } };
}

export function validateForgot(body) {
  const email = cleanEmail(body.email);
  const errors = [];
  if (!EMAIL_RE.test(email) || email.length > 254)
    errors.push("please enter a valid email");
  return { errors, data: { email } };
}

export function validateReset(body) {
  const email = cleanEmail(body.email);
  const code = typeof body.code === "string" ? body.code.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const errors = [];
  if (!EMAIL_RE.test(email)) errors.push("please enter a valid email");
  if (!/^\d{6}$/.test(code)) errors.push("the code must be 6 digits");
  errors.push(...passwordErrors(password));
  return { errors, data: { email, code, password } };
}
