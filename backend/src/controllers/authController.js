import * as authService from "../services/authService.js";
import {
  validateRegister,
  validateLogin,
  validateForgot,
  validateReset,
} from "../validators/authValidator.js";

const COOKIE_NAME = "token";
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

function setAuthCookie(res, userId) {
  res.cookie(COOKIE_NAME, authService.createToken(userId), {
    ...cookieOptions,
    maxAge: SEVEN_DAYS,
  });
}

export const register = async (req, res) => {
  const { errors, data } = validateRegister(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  const user = await authService.registerUser(data);
  setAuthCookie(res, user._id);
  res.status(201).json(user);
};

export const login = async (req, res) => {
  const { errors, data } = validateLogin(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  const user = await authService.verifyLogin(data.email, data.password);
  // the same message for "no such email" and "wrong password"
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });
  setAuthCookie(res, user._id);
  res.json(user);
};

export const forgotPassword = async (req, res) => {
  const { errors, data } = validateForgot(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  // the answer is instant and identical for every email
  authService.requestPasswordReset(data.email).catch((err) => {
    console.error("Password reset email failed:", err.message);
  });
  res.json({ message: "If that email has an account, a code is on its way" });
};

export const resetPassword = async (req, res) => {
  const { errors, data } = validateReset(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }
  const ok = await authService.resetPassword(
    data.email,
    data.code,
    data.password,
  );
  if (!ok) {
    return res.status(400).json({
      message:
        "That code is wrong or has expired. Request a new one if needed.",
    });
  }
  res.json({ message: "Password updated" });
};

export const logout = (req, res) => {
  res.clearCookie(COOKIE_NAME, cookieOptions);
  res.status(204).send();
};

export const me = (req, res) => {
  res.json(req.user);
};
