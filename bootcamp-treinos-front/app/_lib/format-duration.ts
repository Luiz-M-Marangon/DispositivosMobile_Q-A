export function formatDurationInMinutes(durationInSeconds: number) {
  return `${Math.round(durationInSeconds / 60)}min`;
}
