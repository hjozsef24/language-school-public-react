import { useRef, useState } from "react";
import ReactPlayer from "react-player";
import volumeIcon from "../assets/images/volume.svg";
import playIcon from "../assets/images/play.svg";
import pauseIcon from "../assets/images/pause.svg";
import rewindIcon from "../assets/images/rewind.svg";

const YouTubeCustomPlayer = ({ videoUrl, isPlaying, setIsPlaying }) => {
  const playerRef = useRef(null);
  const [played, setPlayed] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const handleSeekMouseDown = () => {
    setSeeking(true);
  };

  const handleSeekChange = (e) => {
    setPlayed(parseFloat(e.target.value));
    if (playerRef.current && seeking) {
      playerRef.current.seekTo(parseFloat(e.target.value) * duration);
    }
  };

  const handleSeekMouseUp = (e) => {
    setSeeking(false);
    if (playerRef.current) {
      playerRef.current.seekTo(parseFloat(e.target.value) * duration);
    }
  };

  const handleProgress = (state) => {
    if (!seeking) {
      setPlayed(state.played);
    }
  };

  const handleDuration = (duration) => {
    setDuration(duration);
  };

  const handleSeekByAmount = (amount) => {
    if (playerRef.current) {
      const newTime = Math.min(
        Math.max(playerRef.current.getCurrentTime() + amount, 0),
        duration
      );
      playerRef.current.seekTo(newTime);
      setPlayed(newTime / duration);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (playerRef.current) {
      playerRef.current.setVolume(newVolume);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="youtube-video-player__wrapper">
      <div onClick={() => setIsPlaying(!isPlaying)}>
        <ReactPlayer
          className="youtube-video-player__inner"
          ref={playerRef}
          url={videoUrl}
          playing={isPlaying}
          onStart={() => setIsPlaying(true)}
          onEnded={() => {
            setIsPlaying(false);
            setPlayed(0);
          }}
          onProgress={handleProgress}
          onDuration={handleDuration}
          volume={volume}
        />
      </div>

      <div className="youtube-video-player__controls">
        <div className="duration">
          <input
            type="range"
            min={0}
            max={0.999999}
            step="any"
            value={played}
            onMouseDown={handleSeekMouseDown}
            onChange={handleSeekChange}
            onMouseUp={handleSeekMouseUp}
            onKeyDown={(e) => e.preventDefault()}
            style={{
              background: `linear-gradient(to right, #25A0BB 0%, #25A0BB ${
                played * 100
              }%, #ddd ${played * 100}%, #ddd 100%)`,
            }}
          />
        </div>

        <div className="navigation">
          <div className="volume">
            <img src={volumeIcon} alt="" />
            <input
              type="range"
              min={0}
              max={1}
              step="any"
              value={volume}
              onChange={handleVolumeChange}
              style={{
                background: `linear-gradient(to right, #25A0BB 0%, #25A0BB ${
                  volume * 100
                }%, #ddd ${volume * 100}%, #ddd 100%)`,
              }}
            />
          </div>

          <div className="navigation__buttons">
            <span>{formatTime(played * duration)}</span>
            <img
              src={rewindIcon}
              alt="Rewind 10s"
              onClick={() => handleSeekByAmount(-10)}
            />

            <div className="play-pause">
              {isPlaying ? (
                <img
                  src={pauseIcon}
                  alt="Pause"
                  onClick={() => setIsPlaying(false)}
                />
              ) : (
                <img
                  src={playIcon}
                  alt="Play"
                  onClick={() => setIsPlaying(true)}
                />
              )}
            </div>

            <img
              src={rewindIcon}
              alt="Forward 10s"
              onClick={() => handleSeekByAmount(+10)}
              style={{ transform: "rotate(180deg)" }}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouTubeCustomPlayer;
