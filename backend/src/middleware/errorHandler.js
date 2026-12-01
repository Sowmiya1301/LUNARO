export function notFound(req, res) {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON" });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }
  if (err.code === 11000) {
    const message = err.keyPattern?.email
      ? "An account with this email already exists"
      : err.keyPattern?.title
        ? "A project with this name already exists"
        : "That record already exists";
    return res.status(409).json({ message });
  }

  console.error(err);
  const status = err.status || 500;
  // in production never leak internal error text
  const message =
    status === 500 && process.env.NODE_ENV === "production"
      ? "Something went wrong"
      : err.message || "Something went wrong";
  res.status(status).json({ message });
}
