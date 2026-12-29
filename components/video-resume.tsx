"use client";

import { useState } from "react";
import { Play, X, Video } from "lucide-react";

export default function VideoResume() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="video-resume-trigger"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Video size={15} />
        <span>Video Resume</span>
        <Play size={12} fill="currentColor" />
      </button>

      {isOpen && (
        <div
          className="video-modal-backdrop"
          role="presentation"
          onClick={() => setIsOpen(false)}
        >
          <section
            className="video-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-resume-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="video-modal-heading">
              <div>
                <span className="video-modal-eyebrow">MEET ME IN 90 SECONDS</span>
                <h2 id="video-resume-title">Video Resume</h2>
              </div>
              <button
                className="video-modal-close"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close video resume"
              >
                <X size={20} />
              </button>
            </div>

            <div className="video-placeholder">
              <div className="video-placeholder-icon">
                <Play size={30} fill="currentColor" />
              </div>
              <strong>My introduction video is coming soon</strong>
              <span>
                This is a placeholder player. A video can be added here when
                your recorded resume is ready.
              </span>
              <small>VIDEO RESUME · UTTAM KUMAR MONDAL</small>
            </div>
            <p className="video-modal-note">
              In the next update, replace this placeholder with your YouTube,
              Vimeo, or self-hosted video.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
