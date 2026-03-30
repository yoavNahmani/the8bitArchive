export function parseYoutubeTime(t: string): number {
  const seconds = parseInt(t.replace(/s$/, ""), 10);
  return isNaN(seconds) ? 0 : seconds;
}

export function getEmbedUrl(link: string): string | null {
  if (!link) return null;
  try {
    const url = new URL(link);
    if (
      (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") &&
      url.pathname.startsWith("/embed/")
    ) {
      return link;
    }
    let videoId: string | null = null;
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.slice(1);
    } else if (url.hostname === "www.youtube.com" || url.hostname === "youtube.com") {
      videoId = url.searchParams.get("v");
    }
    if (!videoId) return null;
    const t = url.searchParams.get("t");
    const start = t ? parseYoutubeTime(t) : 0;
    const base = `https://www.youtube.com/embed/${videoId}`;
    return start > 0 ? `${base}?start=${start}` : base;
  } catch {}
  return null;
}
