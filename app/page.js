"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Dynamically import fireworks to avoid SSR issues
    import("@/lib/fireworks").then((mod) => {
      const cleanup = mod.default();
      // Store cleanup for potential future use
      window.__fireworksCleanup = cleanup;
    });
  }, []);

  return (
    <>
      {/* SVG Sprite Definitions */}
      <svg className="svg-defs" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <symbol id="icon-play" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </symbol>
          <symbol id="icon-pause" viewBox="0 0 24 24">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </symbol>
          <symbol id="icon-sound-on" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </symbol>
          <symbol id="icon-sound-off" viewBox="0 0 24 24">
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
          </symbol>
          <symbol id="icon-close" viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </symbol>
          <symbol id="icon-settings" viewBox="0 0 24 24">
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" />
          </symbol>
          <symbol id="icon-eye-off" viewBox="0 0 24 24">
            <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
          </symbol>
          <symbol id="icon-fullscreen" viewBox="0 0 24 24">
            <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
          </symbol>
        </defs>
      </svg>

      <div className="stage-container remove">
        <div className="canvas-container">
          <canvas id="trails-canvas"></canvas>
          <canvas id="main-canvas"></canvas>
        </div>

        {/* Wishes Overlay */}
        <div id="wishes-layer"></div>

        {/* Controls */}
        <div className="controls">
          <button className="sound-btn" aria-label="Toggle sound">
            <svg><use href="#icon-sound-on" xlinkHref="#icon-sound-on"></use></svg>
          </button>
        </div>

        {/* Stop Wishes Button */}
        <button className="stop-wishes-btn" aria-label="Toggle wishes" title="Ẩn/Hiện câu chúc">
          <svg><use href="#icon-eye-off" xlinkHref="#icon-eye-off"></use></svg>
        </button>

        {/* Menu */}
        <div className="menu hide">
          <div className="menu__inner-wrap">
            <h3 className="menu__header">Settings</h3>
            <div className="form-option">
              <label className="shell-type-label" data-help="shellType">Shell Type</label>
              <select className="shell-type"></select>
            </div>
            <div className="form-option">
              <label className="shell-size-label" data-help="shellSize">Shell Size</label>
              <select className="shell-size"></select>
            </div>
            <div className="form-option">
              <label className="quality-ui-label" data-help="quality">Quality</label>
              <select className="quality-ui"></select>
            </div>
            <div className="form-option">
              <label className="sky-lighting-label" data-help="skyLighting">Sky Lighting</label>
              <select className="sky-lighting"></select>
            </div>
            <div className="form-option">
              <label className="scaleFactor-label" data-help="scaleFactor">Scale</label>
              <select className="scaleFactor"></select>
            </div>
            <div className="form-option form-option--checkbox">
              <label className="word-shell-label" data-help="wordShell">
                <input type="checkbox" className="word-shell" />
                Word Shells
              </label>
            </div>
            <div className="form-option form-option--checkbox">
              <label className="auto-launch-label" data-help="autoLaunch">
                <input type="checkbox" className="auto-launch" />
                Auto Launch
              </label>
            </div>
            <div className="form-option form-option--checkbox form-option--finale-mode">
              <label className="finale-mode-label" data-help="finaleMode">
                <input type="checkbox" className="finale-mode" />
                Finale Mode
              </label>
            </div>
            <div className="form-option form-option--checkbox">
              <label className="hide-controls-label" data-help="hideControls">
                <input type="checkbox" className="hide-controls" />
                Hide Controls
              </label>
            </div>
            <div className="form-option form-option--checkbox form-option--fullscreen">
              <label className="fullscreen-label" data-help="fullscreen">
                <input type="checkbox" className="fullscreen" />
                Fullscreen
              </label>
            </div>
            <div className="form-option form-option--checkbox">
              <label className="long-exposure-label" data-help="longExposure">
                <input type="checkbox" className="long-exposure" />
                Long Exposure
              </label>
            </div>
          </div>
        </div>

        {/* Help Modal */}
        <div className="help-modal">
          <div className="help-modal__overlay"></div>
          <div className="help-modal__body">
            <h3 className="help-modal__header"></h3>
            <p></p>
            <button className="help-modal__close-btn">&times;</button>
          </div>
        </div>
      </div>
    </>
  );
}
