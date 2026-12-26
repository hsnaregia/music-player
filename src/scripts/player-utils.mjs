export function formatTime(value) {
  if (!Number.isFinite(value) || value <= 0) return "0:00";

  const seconds = Math.floor(value);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function clampTrackIndex(index, trackCount) {
  if (!Number.isInteger(trackCount) || trackCount <= 0) return -1;

  const numericIndex = Number(index);
  if (!Number.isFinite(numericIndex)) return 0;

  return Math.min(Math.max(Math.trunc(numericIndex), 0), trackCount - 1);
}

export function moveTrackIndex(currentIndex, trackCount, direction) {
  if (!Number.isInteger(trackCount) || trackCount <= 0) return -1;

  const current = clampTrackIndex(currentIndex, trackCount);
  const step = Number.isFinite(direction) ? Math.trunc(direction) : 0;
  if (step === 0) return current;

  return ((current + step) % trackCount + trackCount) % trackCount;
}
