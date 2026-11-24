"use client";

import { useRef, useState } from "react";

export default function VideoThumbnail({
  videoSrc,
  thumbnail,
  width = 1300,
  height = 900,
  className = "",
  playButtonClassName = "",
  videoClassName = "",
  showControls = true,
  autoPlay = true,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    if (!videoRef.current) return;

    try {
      await videoRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Video playback failed:", error);
    }
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  return (
    <div
      className={`relative w-full rounded-xl overflow-hidden mb-6 ${className}`}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={thumbnail}
        width={width}
        height={height}
        controls={isPlaying && showControls}
        playsInline
        className={`w-full h-auto object-cover rounded-xl ${videoClassName}`}
        onPause={handlePause}
        onEnded={handlePause}
      />

      {!isPlaying && (
        <button
          onClick={handlePlay}
          className={`absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-all duration-300 ${playButtonClassName}`}
          aria-label="Play video"
        >
          <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-black rounded-full hover:scale-110 transition-transform duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-8 h-8 md:w-10 md:h-10 "
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}
    </div>
  );
}
