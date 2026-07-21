/**
 * HeroBackground — adapted from a 21st.dev radial-glow background component.
 *
 * The source used `bg-white` + a single `radial-gradient(... , transparent)`
 * glow with `mix-blend-multiply`. Here it's re-themed to À l'eau gaz's teal +
 * aqua "water" palette and layered for depth, with a faint grid texture.
 * Purely decorative (aria-hidden, pointer-events disabled) so it never
 * interferes with the hero content.
 */
export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* Azure top-left glow (21st.dev radial-glow technique, multiply blend) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 12%, #2f72f0 0%, transparent 58%)",
          opacity: 0.16,
          mixBlendMode: "multiply",
        }}
      />
      {/* Aqua right-side glow */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 92% 28%, #22c0e6 0%, transparent 52%)",
          opacity: 0.18,
          mixBlendMode: "multiply",
        }}
      />
      {/* Soft lower aqua wash */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(120% 80% at 50% 120%, #8ebbff 0%, transparent 60%)",
          opacity: 0.22,
          mixBlendMode: "multiply",
        }}
      />

      {/* Fine grid texture for subtle structure */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(28,69,173,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,69,173,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(120% 80% at 50% 20%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(120% 80% at 50% 20%, #000 30%, transparent 75%)",
        }}
      />
    </div>
  );
}
