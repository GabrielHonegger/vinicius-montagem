import React, { useRef, useState } from 'react';

interface VideoWithAudioProps {
  src: string;
  title: string;
  className?: string;
  loop?: boolean;
  playsInline?: boolean;
  preload?: string;
  'aria-label'?: string;
}

const VideoWithAudio: React.FC<VideoWithAudioProps> = ({
  src,
  title,
  className = '',
  loop = true,
  playsInline = true,
  preload = 'metadata',
  'aria-label': ariaLabel
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  const handlePlay = () => {
    if (!hasUserInteracted && videoRef.current) {
      // Remove o muted quando o usuário clica para dar play
      videoRef.current.muted = false;
      setHasUserInteracted(true);
    }
  };

  const handleClick = () => {
    if (!hasUserInteracted && videoRef.current) {
      // Remove o muted quando o usuário clica no vídeo
      videoRef.current.muted = false;
      setHasUserInteracted(true);
    }
  };

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      loop={loop}
      muted={!hasUserInteracted} // Começa muted, mas remove quando usuário interage
      playsInline={playsInline}
      controls
      preload={preload}
      aria-label={ariaLabel || title}
      onPlay={handlePlay}
      onClick={handleClick}
    />
  );
};

export { VideoWithAudio };
