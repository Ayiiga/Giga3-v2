/** Display-only normalization for independent Convex / Pages deployments. */
export function sampleCount(value: unknown): string {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? String(value) : "Unavailable";
}

export function samplePercent(value: unknown): string {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100
    ? `${value}%` : "Not measured";
}

/** Neither legacy nor current health responses provide measured uptime. */
export function uptimeLabel(_response: { uptimePercent?: unknown }): string {
  return "Not measured";
}

export function serviceStatusLabel(
  response: { measurementStatusVersion?: unknown },
  snapshot: { status?: unknown; lastCheck?: unknown },
): string {
  if (response.measurementStatusVersion !== 1 ||
      typeof snapshot.lastCheck !== "number" || !Number.isFinite(snapshot.lastCheck)) {
    return "No verified recent measurement";
  }
  return snapshot.status === "healthy" || snapshot.status === "degraded" || snapshot.status === "down"
    ? snapshot.status : "No verified recent measurement";
}
