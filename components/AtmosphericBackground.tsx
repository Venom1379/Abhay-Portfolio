"use client";

const STAR_POSITIONS = [
  { top: "12%", left: "18%", delay: "0s", size: 2 },
  { top: "24%", left: "78%", delay: "1.4s", size: 2.5 },
  { top: "41%", left: "34%", delay: "2.8s", size: 2 },
  { top: "58%", left: "86%", delay: "0.9s", size: 3 },
  { top: "73%", left: "22%", delay: "3.5s", size: 2 },
  { top: "84%", left: "64%", delay: "2.1s", size: 2.5 },
  { top: "16%", left: "55%", delay: "4.2s", size: 1.5 },
];

export default function AtmosphericBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Faint diagonal line texture */}
      <div className="bg-diagonal-lines absolute inset-0" />

      {/* Subtle crimson & indigo radial ambient glows */}
      <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#ff0f55]/10 blur-[140px]" />
      <div className="absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-[#ff0f55]/6 blur-[160px]" />

      {/* Slowly twinkling star dots */}
      {STAR_POSITIONS.map((star, index) => (
        <span
          key={index}
          className="star-dot absolute rounded-full bg-white/80"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}
