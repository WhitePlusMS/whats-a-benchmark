// Presentation stays outside the preserved sample evidence.
interface MediaPresentation {
  aspectRatio?: number;
  refreshOnRetry?: boolean;
}
export const mediaPresentation: Partial<Record<string, MediaPresentation>> = {
  "videos/libero-episode0-reconstructed.mp4": { aspectRatio: 1, refreshOnRetry: true },
  "images/libero-episode0-first.png": { refreshOnRetry: true },
  "images/libero-episode0-last.png": { refreshOnRetry: true },
};
