import { createHmac, randomInt } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import PasswordReset from "../models/PasswordReset.js";
import { sendResetEmail } from "./mailService.js";

const SALT_ROUNDS = 12;
const CODE_TTL_MS = 10 * 60 * 1000; // the code works for 10 minutes
const RESET_WAIT_MS = 60 * 1000; // at most one email per minute
const MAX_ATTEMPTS = 5;
// compared against when the email is unknown, so the response takes the same time either way
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", SALT_ROUNDS);

// a keyed hash: without JWT_SECRET, a stolen database does not reveal the code
const hashCode = (email, code) =>
  createHmac("sha256", process.env.JWT_SECRET)
    .update(`${email}:${code}`)
    .digest("hex");

export async function registerUser({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  return User.create({ name, email, passwordHash });
}

export async function verifyLogin(email, password) {
  const user = await User.findOne({ email }).select("+passwordHash");
  const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  return ok && user ? user : null;
}

export const findUserById = (id) => User.findById(id);

export const createToken = (userId) =>
  jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

// returns the code, or null when nothing was sent (unknown email, or asked too soon)
export async function requestPasswordReset(email) {
  const user = await User.findOne({ email });
  if (!user) return null;

  const existing = await PasswordReset.findOne({ user: user._id });
  if (existing && existing.sentAt.getTime() + RESET_WAIT_MS > Date.now())
    return null;

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await PasswordReset.findOneAndUpdate(
    { user: user._id },
    {
      codeHash: hashCode(user.email, code),
      attempts: 0,
      sentAt: new Date(),
      expiresAt: new Date(Date.now() + CODE_TTL_MS),
    },
    { upsert: true },
  );

  try {
    await sendResetEmail(user.email, code);
  } catch (err) {
    await PasswordReset.deleteOne({ user: user._id }); // a code nobody received must not block the next try
    throw err;
  }
  return code;
}

// returns true when the password was changed
export async function resetPassword(email, code, password) {
  const user = await User.findOne({ email });
  if (!user) return false;

  const now = new Date();
  const record = await PasswordReset.findOne({ user: user._id });
  if (!record || record.expiresAt <= now || record.attempts >= MAX_ATTEMPTS)
    return false;

  // check and delete in ONE step, so a code can be used only once
  const match = await PasswordReset.findOneAndDelete({
    user: user._id,
    codeHash: hashCode(user.email, code),
    attempts: { $lt: MAX_ATTEMPTS },
    expiresAt: { $gt: now },
  });
  if (!match) {
    await PasswordReset.updateOne(
      { user: user._id },
      { $inc: { attempts: 1 } },
    );
    return false;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  await User.updateOne(
    { _id: user._id },
    { passwordHash, passwordChangedAt: new Date() },
  );
  return true;
}
