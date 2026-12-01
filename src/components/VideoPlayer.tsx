"use client";

import { IKVideoPlayer } from "@imagekit/video-player/react";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
}

const isEmbedUrl = (url: string) =>
  /youtube\.com|youtu\.be|vimeo\.com/i.test(url);

const extractImageKitId = (url: string): string => {
  const match = url.match(/^https?:\/\/ik\.imagekit\.io\/([^/]+)\//i);
  return match?.[1] || "";
};

const VideoPlayer = ({ src, poster, title = "Video player" }: VideoPlayerProps) => {
  if (!src) return null;

  if (isEmbedUrl(src)) {
    return (
      <div className="mt-8 aspect-[16/9] rounded-[16px] overflow-hidden surface-card p-2">
        <iframe
          src={src}
          title={title}
          className="w-full h-full rounded-[10px]"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const imagekitId =
    process.env.NEXT_PUBLIC_IMAGEKIT_ID?.trim() || extractImageKitId(src);

  if (!imagekitId) {
    return (
      <div className="mt-8 rounded-[16px] overflow-hidden surface-card p-2">
        <video
          controls
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={title}
          className="w-full aspect-video rounded-[10px] bg-black"
        >
          <source src={src} />
        </video>
      </div>
    );
  }

  const ikOptions = {
    imagekitId,
    seekThumbnails: true,
  };

  const source = {
    src,
  };

  return (
    <div className="mt-8 rounded-[16px] overflow-hidden surface-card p-2">
      <div className="rounded-[10px] overflow-hidden bg-black">
        <IKVideoPlayer
          ikOptions={ikOptions}
          videoJsOptions={{
            controls: true,
            fluid: true,
            ...(poster ? { poster } : {}),
          }}
          source={source}
        />
      </div>
    </div>
  );
};

export default VideoPlayer;
