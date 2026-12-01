import { request } from "./api";

export const register = (name, email, password) =>
  request("/auth/register", {
    method: "POST",
    body: { name, email, password },
  });

export const login = (email, password) =>
  request("/auth/login", { method: "POST", body: { email, password } });

export const forgotPassword = (email) =>
  request("/auth/forgot-password", { method: "POST", body: { email } });

export const resetPassword = (email, code, password) =>
  request('/auth/reset-password', { method: 'POST', body: { email, code, password } })

export const logout = () => request("/auth/logout", { method: "POST" });

export const getMe = () => request("/auth/me");
