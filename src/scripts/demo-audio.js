const playIcon = `<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" fill="#0E3A33"><path d="M5 3l10 6-10 6z"></path></svg>`;
const pauseIcon = `<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" fill="#0E3A33"><rect x="4" y="3" width="4" height="12"></rect><rect x="10" y="3" width="4" height="12"></rect></svg>`;

export function initDemoAudio() {
  const buttons = [...document.querySelectorAll("[data-audio]")];
  if (!buttons.length) return;

  /** @type {HTMLAudioElement | null} */
  let current = null;
  /** @type {HTMLButtonElement | null} */
  let currentButton = null;

  const setPlaying = (button, playing) => {
    const icon = button.querySelector("[data-audio-icon]");
    if (icon) icon.innerHTML = playing ? pauseIcon : playIcon;
    button.setAttribute("aria-pressed", String(playing));
  };

  const stop = () => {
    if (current) {
      current.pause();
      current.currentTime = 0;
    }
    if (currentButton) setPlaying(currentButton, false);
    current = null;
    currentButton = null;
  };

  buttons.forEach((button) => {
    if (!(button instanceof HTMLButtonElement)) return;
    const caption = button.querySelector("[data-audio-caption]");
    const originalCaption = caption?.textContent ?? "";

    button.addEventListener("click", () => {
      const src = button.getAttribute("data-audio");
      if (!src) return;

      if (currentButton === button && current && !current.paused) {
        current.pause();
        setPlaying(button, false);
        return;
      }

      stop();

      const audio = new Audio(src);
      current = audio;
      currentButton = button;
      setPlaying(button, true);

      audio.addEventListener("ended", () => {
        if (currentButton === button) setPlaying(button, false);
        current = null;
        currentButton = null;
      });

      audio.addEventListener("error", () => {
        if (caption) caption.textContent = "Audio unavailable";
        setPlaying(button, false);
        current = null;
        currentButton = null;
      });

      audio.play().catch(() => {
        if (caption) caption.textContent = "Audio unavailable";
        setPlaying(button, false);
        current = null;
        currentButton = null;
      });

      if (caption && caption.textContent === "Audio unavailable") {
        caption.textContent = originalCaption;
      }
    });
  });
}

initDemoAudio();
