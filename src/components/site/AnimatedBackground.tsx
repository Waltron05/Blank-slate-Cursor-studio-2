/**
 * Global flowing background.
 * Layered animated SVG waves that continuously flow horizontally,
 * combined with slow-drifting blurred orbs for depth.
 *
 * Pointer-events disabled — purely decorative.
 */
const AnimatedBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-background" />

      {/* Drifting blurred orbs for ambient depth */}
      <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-mint/35 blur-3xl animate-drift-slow opacity-70" />
      <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-forest/15 blur-3xl animate-drift-medium opacity-70" />
      <div className="absolute bottom-0 left-1/4 h-[30rem] w-[30rem] rounded-full bg-gold/15 blur-3xl animate-drift-fast opacity-50" />

      {/* Flowing wave layers — continuously translate horizontally */}
      <svg
        className="absolute inset-x-0 top-1/4 w-[200%] h-[28rem] animate-wave-slow opacity-40"
        viewBox="0 0 2400 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,160 C300,80 600,240 900,160 C1200,80 1500,240 1800,160 C2100,80 2400,240 2400,160 L2400,320 L0,320 Z"
          fill="hsl(var(--mint) / 0.45)"
        />
      </svg>

      <svg
        className="absolute inset-x-0 top-1/2 w-[200%] h-[26rem] animate-wave-medium opacity-50"
        viewBox="0 0 2400 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,180 C400,260 800,80 1200,180 C1600,280 2000,100 2400,180 L2400,320 L0,320 Z"
          fill="hsl(var(--forest) / 0.18)"
        />
      </svg>

      <svg
        className="absolute inset-x-0 bottom-0 w-[200%] h-[24rem] animate-wave-fast opacity-50"
        viewBox="0 0 2400 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,200 C300,140 600,260 900,200 C1200,140 1500,260 1800,200 C2100,140 2400,260 2400,200 L2400,320 L0,320 Z"
          fill="hsl(var(--mint-light) / 0.55)"
        />
      </svg>

      {/* Top vignette so content stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_0%,_hsl(var(--background)/0.55)_70%)]" />
    </div>
  );
};

export default AnimatedBackground;
