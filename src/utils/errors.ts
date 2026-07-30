import { isAxiosError } from "axios";

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!isAxiosError(error)) return fallback;

  const maybeMessage = error.response?.data;
  if (typeof maybeMessage === "object" && maybeMessage !== null && "message" in maybeMessage) {
    const value = maybeMessage.message;
    if (typeof value === "string" && value.trim()) return value;
  }

  return fallback;
}
