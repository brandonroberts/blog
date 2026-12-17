declare module 'virtual:youtube-videos' {
  export interface YouTubeFeedVideo {
    videoId: string;
    title: string;
    url: string;
    published: string;
    description?: string;
  }

  export const youtubeVideos: YouTubeFeedVideo[];
}
