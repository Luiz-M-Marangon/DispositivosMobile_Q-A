export function formatDurationInMinutes(durationInSeconds: number) {
  return `${Math.round(durationInSeconds / 60)}min`;
}

export function formatDurationInHoursAndMinutes(durationInSeconds: number) {
  const totalMinutes = Math.floor(durationInSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h${minutes}m`;
}
