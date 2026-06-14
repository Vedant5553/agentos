"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, Share2, RefreshCw } from "lucide-react";
import StatusDot from "./StatusDot";

export default function BriefingPlayer({ briefing, onRegenerate, onSendWhatsApp }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [duration, setDuration] = useState(114); // mock duration of 1m 54s
  const [audioUrl, setAudioUrl] = useState(null);

  const audioRef = useRef(null);
  const progressRef = useRef(null);

  // Parse words from transcript for text tracking
  const words = briefing?.transcript ? briefing.transcript.split(/\s+/) : [];
  
  // Dynamic highlighting: split the text into chunks based on current play percentage
  const highlightProgressIndex = Math.min(
    Math.floor((currentTime / duration) * words.length),
    words.length
  );

  useEffect(() => {
    // If TTS API outputs base64 audio, we can create a blob URI.
    if (briefing?.audioContent) {
      const audioBlob = new Blob(
        [Uint8Array.from(atob(briefing.audioContent), (c) => c.charCodeAt(0))],
        { type: "audio/mp3" }
      );
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [briefing?.audioContent]);

  // Audio elements event binding
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 114);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioUrl]);

  // Sync volume change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => console.log("Audio playback failed: ", err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressBarChange = (e) => {
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const newTime = percentage * duration;

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const isReady = briefing?.status === "ready";

  return (
    <div className="card w-full p-6 flex flex-col gap-6 overflow-hidden">
      {audioUrl && <audio ref={audioRef} src={audioUrl} />}

      {/* Top Section */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <span className="text-label text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Today's Intelligence Briefing
          </span>
          <h2
            className="text-2xl font-bold text-[var(--text-primary)] mt-1"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {briefing?.date || new Date().toLocaleDateString([], { dateStyle: "long" })}
          </h2>
        </div>

        {/* Connection status tag */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs">
          <StatusDot status={isReady ? "complete" : "running"} />
          <span className="text-[10px] uppercase font-semibold text-[var(--text-secondary)] font-mono">
            {isReady ? "Ready" : "Generating..."}
          </span>
        </div>
      </div>

      {/* Waveform / Visualizer and Player controls */}
      <div className="bg-[var(--bg-void)] border border-[var(--border-subtle)] rounded-2xl p-5 flex flex-col gap-5 relative">
        <div className="flex items-center gap-5">
          {/* Main big Play Button */}
          <button
            onClick={togglePlay}
            disabled={!isReady}
            className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer select-none text-[#F1F5F9] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 shrink-0"
            style={{
              background: "linear-gradient(135deg, #534AB7 0%, #7B72E0 100%)",
              boxShadow: isPlaying
                ? "0 0 24px rgba(123, 114, 224, 0.5)"
                : "0 0 16px rgba(83, 74, 183, 0.4)",
            }}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>

          {/* Simple Animated Waveform */}
          <div className="flex-grow flex items-center gap-1.5 h-10 overflow-hidden select-none">
            {Array.from({ length: 48 }).map((_, idx) => {
              // Create dynamic heights
              const speedFactor = 0.5 + Math.random();
              const baseHeight = 4 + Math.sin(idx / 4) * 16 + Math.cos(idx / 2) * 8;
              const animatedHeight = isPlaying
                ? Math.max(4, baseHeight + Math.sin(currentTime * speedFactor * 10) * 12)
                : Math.max(4, baseHeight);

              return (
                <div
                  key={idx}
                  className="w-1 rounded-full transition-all duration-150"
                  style={{
                    height: `${Math.min(40, animatedHeight)}px`,
                    backgroundColor: idx / 48 < currentTime / duration ? "var(--purple-bright)" : "var(--bg-elevated)",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Progress & Duration Slider */}
        <div className="flex flex-col gap-1.5">
          <div
            ref={progressRef}
            onClick={handleProgressBarChange}
            className="progress-bar w-full cursor-pointer relative"
          >
            <div
              className="progress-fill"
              style={{
                width: `${(currentTime / duration) * 100}%`,
                backgroundColor: "var(--purple-bright)",
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-[var(--text-muted)] font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume & Audio settings */}
        <div className="flex justify-end items-center gap-3 border-t border-[var(--border-subtle)] pt-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-[var(--purple-bright)]"
            />
          </div>
        </div>
      </div>

      {/* Transcript Section */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--text-secondary)]">
          Intelligence Transcript
        </h4>
        <div
          className="bg-[var(--bg-void)] border border-[var(--border-subtle)] rounded-xl p-4 max-h-56 overflow-y-auto text-sm leading-relaxed text-[var(--text-secondary)] font-normal custom-scrollbar"
          style={{ fontFamily: "var(--font-inter), sans-serif", lineHeight: "1.7" }}
        >
          {words.length > 0 ? (
            words.map((word, idx) => (
              <span
                key={idx}
                className={`transition-colors duration-150 mr-1.5 inline-block ${
                  idx < highlightProgressIndex ? "text-[var(--text-primary)] font-medium" : ""
                }`}
              >
                {word}
              </span>
            ))
          ) : (
            <p className="text-[var(--text-muted)] italic">
              No transcript available. Run the daily briefing cycles.
            </p>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
        <button
          onClick={onSendWhatsApp}
          disabled={!isReady}
          className="btn-secondary flex items-center justify-center gap-2 text-xs py-2.5 px-4 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Send to WhatsApp</span>
        </button>

        <button
          onClick={onRegenerate}
          className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1.5 px-3 py-2 border border-transparent rounded-lg hover:bg-[var(--bg-elevated)] transition-colors select-none cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Regenerate Briefing</span>
        </button>
      </div>
    </div>
  );
}
