export function normalizeYoutubeLink(url: string): string {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^(www\.|m\.)/, "");

    if (hostname === "youtu.be") {
      const videoId = parsed.pathname.slice(1);
      return `https://youtu.be/${videoId}`;
    }

    if (hostname === "youtube.com") {
      const videoId =
        parsed.searchParams.get("v") ??
        (parsed.pathname.startsWith("/embed/")
          ? parsed.pathname.split("/embed/")[1]
          : null);

      if (videoId) return `https://youtu.be/${videoId}`;
    }
  } catch {
    // Not a valid URL — return as-is
  }

  return url;
}

export const isUrl = (value: string) =>
  value.startsWith("http") || value.startsWith("youtu.be");
