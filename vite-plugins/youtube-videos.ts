import { Plugin } from 'vite';

export interface YouTubeFeedVideo {
  videoId: string;
  title: string;
  url: string;
  published: string;
  description?: string;
}

const YOUTUBE_CHANNEL_ID = 'UClb3aBqsBD_srhaSGTAEq-Q';
const YOUTUBE_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function extractTag(xml: string, tagName: string): string {
  const escaped = tagName.replace(':', '\\:');
  const match = xml.match(
    new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`)
  );
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

function parseYouTubeFeed(xml: string): YouTubeFeedVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const videos: YouTubeFeedVideo[] = [];

  for (const entry of entries) {
    const videoId = extractTag(entry, 'yt:videoId');
    const title = extractTag(entry, 'title');
    const published = extractTag(entry, 'published');
    const rawDescription = extractTag(entry, 'media:description');
    const firstParagraph = rawDescription
      .split(/\r?\n\r?\n/)[0]
      ?.replace(/\s+/g, ' ')
      .trim();

    if (!videoId || !title) {
      continue;
    }

    videos.push({
      videoId,
      title,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      published,
      description:
        firstParagraph && firstParagraph.length > 0
          ? firstParagraph.length > 220
            ? `${firstParagraph.slice(0, 217).trimEnd()}...`
            : firstParagraph
          : undefined,
    });
  }

  return videos;
}

/**
 * Vite plugin that fetches recent uploads from Brandon Roberts' YouTube channel
 * RSS feed at build time and exposes them via `virtual:youtube-videos`.
 */
export function youtubeVideosPlugin(): Plugin {
  const virtualModuleId = 'virtual:youtube-videos';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;
  let cachedVideos: string | null = null;
  let isTestMode = false;

  return {
    name: 'youtube-videos',
    configResolved(config) {
      isTestMode = config.mode === 'test';
    },
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
      return undefined;
    },
    async load(id) {
      if (id === resolvedVirtualModuleId) {
        if (isTestMode) {
          return 'export const youtubeVideos = [];';
        }
        if (!cachedVideos) {
          try {
            const response = await fetch(YOUTUBE_FEED_URL);
            if (!response.ok) {
              cachedVideos = '[]';
            } else {
              const xml = await response.text();
              const videos = parseYouTubeFeed(xml);
              cachedVideos = JSON.stringify(videos);
            }
          } catch (error) {
            console.error('Failed to fetch YouTube RSS feed:', error);
            cachedVideos = '[]';
          }
        }
        return `export const youtubeVideos = ${cachedVideos};`;
      }
      return undefined;
    },
  };
}
