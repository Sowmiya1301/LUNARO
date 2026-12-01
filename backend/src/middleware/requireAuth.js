import { verifyToken, findUserById } from "../services/authService.js";

export async function requireAuth(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ message: "Please log in" });

  try {
    const { sub, iat } = verifyToken(token);
    const user = await findUserById(sub);
    if (!user) return res.status(401).json({ message: "Please log in" });

    // the password was changed after this login was issued
    if (
      user.passwordChangedAt &&
      Math.floor(user.passwordChangedAt.getTime() / 1000) > iat
    ) {
      return res
        .status(401)
        .json({ message: "Your session has expired. Please log in again." });
    }

    req.user = user;
    req.userId = user._id;
    next();
  } catch {
    res
      .status(401)
      .json({ message: "Your session has expired. Please log in again." });
  }
}
