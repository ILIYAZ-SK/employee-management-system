export function errorHandler(error, _request, response, _next) {
  if (response.headersSent) {
    return;
  }

  if (error.type === "entity.parse.failed") {
    response.status(400).json({ message: "Request body must contain valid JSON" });
    return;
  }

  if (error.code === 11000) {
    response.status(409).json({
      message: "An employee with this email already exists",
      field: Object.keys(error.keyPattern ?? {})[0] ?? "email",
    });
    return;
  }

  if (error.name === "ValidationError") {
    response.status(400).json({
      message: "Request validation failed",
      details: Object.fromEntries(
        Object.entries(error.errors).map(([field, detail]) => [
          field,
          detail.message,
        ]),
      ),
    });
    return;
  }

  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  const payload = {
    message: status === 500 ? "Internal server error" : error.message,
  };

  if (error.details) {
    payload.details = error.details;
  }

  response.status(status).json(payload);
}
