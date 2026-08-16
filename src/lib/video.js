/** YouTube video IDs are 11 characters: letters, numbers, _ and - */
const YOUTUBE_VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/** Loom share IDs are 32 hex characters, optionally hyphenated as a UUID */
const LOOM_VIDEO_ID_PATTERN =
  /^[a-f0-9]{32}$|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

const LOOM_URL_PATTERN =
  /(?:https?:\/\/)?(?:www\.)?loom\.com\/(?:share|embed)\/([a-f0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i;

export function isValidYouTubeVideoId(id) {
  return typeof id === "string" && YOUTUBE_VIDEO_ID_PATTERN.test(id.trim());
}

export function isValidLoomVideoId(id) {
  return typeof id === "string" && LOOM_VIDEO_ID_PATTERN.test(id.trim());
}

function extractLoomId(value) {
  const trimmed = value.trim();
  if (isValidLoomVideoId(trimmed)) return trimmed;
  return trimmed.match(LOOM_URL_PATTERN)?.[1] ?? null;
}

/**
 * Accepts a YouTube ID, Loom ID, or Loom share/embed URL.
 * @returns {{ provider: "youtube" | "loom", id: string, embedSrc: string } | null}
 */
export function resolveDemoVideo(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  const trimmed = value.trim();

  if (isValidYouTubeVideoId(trimmed)) {
    return {
      provider: "youtube",
      id: trimmed,
      embedSrc: `https://www.youtube.com/embed/${trimmed}?autoplay=1`,
    };
  }

  const loomId = extractLoomId(trimmed);
  if (loomId) {
    return {
      provider: "loom",
      id: loomId,
      embedSrc: `https://www.loom.com/embed/${loomId}?autoplay=1`,
    };
  }

  return null;
}
