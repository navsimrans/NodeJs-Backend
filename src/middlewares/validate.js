// generic validator for body, params, or query using a Zod schema
export const validate =
  (schema, source = 'body') =>
  (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const details = result.error.flatten();
      return res.status(400).json({ error: 'Validation failed', details });
    }
    // replace with parsed (trimmed/coerced) data
    req[source] = result.data;
    next();
  };
