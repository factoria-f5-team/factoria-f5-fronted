import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

const codeTokens = [
  "const",
  "=>",
  "F5",
  "</>",
  "React",
  "{}",
  "API",
  "async",
  "fetch",
  "01",
  "return",
  "[]",
  "<div>",
  "npm",
  "git",
  "CSS",
];

function CodeRainBackground() {
  const canvasRef = useRef(null);
  const { t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const fontSize = 14;
    const columnWidth = 44;
    let columns = 0;
    let drops = [];
    let animationId = null;
    let lastTime = 0;

    const bgColor = isDark ? "#0d1117" : "#F4F5F7";
    const trailColor = isDark ? "rgba(13, 17, 23, 0.18)" : "rgba(244, 245, 247, 0.16)";
    const orangeColor = isDark ? "rgba(254, 71, 2, 0.34)" : "rgba(254, 71, 2, 0.22)";
    const neutralColor = isDark ? "rgba(148, 163, 184, 0.22)" : "rgba(17, 24, 39, 0.14)";

    function setupCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.ceil(canvas.width / columnWidth);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * (canvas.height / fontSize))
      );

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function drawFrame() {
      ctx.fillStyle = trailColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const token = codeTokens[Math.floor(Math.random() * codeTokens.length)];
        const x = i * columnWidth + 8;
        const y = drops[i] * fontSize;

        ctx.fillStyle = i % 3 === 0 ? orangeColor : neutralColor;
        ctx.fillText(token, x, y);

        if (y > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    }

    setupCanvas();

    if (isPaused) {
      for (let step = 0; step < 6; step++) {
        drawFrame();
      }
      window.addEventListener("resize", setupCanvas);
      return () => window.removeEventListener("resize", setupCanvas);
    }

    function animate(timestamp) {
      if (timestamp - lastTime > 75) {
        drawFrame();
        lastTime = timestamp;
      }
      animationId = window.requestAnimationFrame(animate);
    }

    animationId = window.requestAnimationFrame(animate);
    window.addEventListener("resize", setupCanvas);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", setupCanvas);
    };
  }, [isPaused, isDark]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        className="fixed right-4 bottom-4 z-40 rounded-full border border-gray-300 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#111827] shadow-sm backdrop-blur-sm transition hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-700 dark:bg-[#161b26]/90 dark:text-gray-100"
      >
        {isPaused ? t.background.resume : t.background.pause}
      </button>
    </>
  );
}

export default CodeRainBackground;
