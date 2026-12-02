import "server-only";
import Anthropic from "@anthropic-ai/sdk";

/** Wraps a route handler so failures come back as JSON the UI can show. */
export function safe<A extends unknown[]>(handler: (...args: A) => Promise<Response>) {
  return async (...args: A) => {
    try {
      return await handler(...args);
    } catch (err) {
      const status = err instanceof Anthropic.APIError && err.status ? err.status : 500;
      const message =
        err instanceof Anthropic.AuthenticationError
          ? "Anthropic API key missing or invalid. Set ANTHROPIC_API_KEY."
          : err instanceof Error
            ? err.message
            : "Unexpected error";
      console.error(err);
      return Response.json({ error: message }, { status });
    }
  };
}
