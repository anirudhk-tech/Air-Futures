import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-16px)] bg-[#050607] text-white flex items-center justify-center px-6">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
        {/* LEFT: Text content */}
        <div className="max-w-xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight">
            <span className="text-[#44ff88] font-bold">AIR</span>{" "}
            <span className="tracking-tight">FUTURES</span>
          </h1>

          <div className="flex items-center gap-2 text-sm tracking-[0.25em] uppercase text-neutral-400">
            <span>Signals from the future of AI</span>
          </div>

          <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
            In‑depth analysis, research insights, and thoughtful exploration of
            where artificial intelligence is taking humanity.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <Button
              size="lg"
              className="bg-[#44ff88] text-black hover:bg-[#36d46f] px-8 w-60"
            >
              Read latest issue
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#44ff88] text-[#44ff88] bg-black px-8 w-80"
            >
              Subscribe to AIR FUTURES
            </Button>
          </div>
        </div>

        {/* RIGHT: Neon orb / visualization */}
        <div className="relative w-full md:w-[420px] h-[320px] rounded-3xl bg-[#050607] border border-neutral-800 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1df26a33,transparent_65%)] opacity-70" />
          <div className="relative w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,#3dff8b,#0b2616)] blur-sm shadow-[0_0_80px_10px_rgba(61,255,139,0.7)]" />
          <div className="absolute w-2 h-2 rounded-full bg-[#44ff88] top-10 right-16 shadow-[0_0_20px_6px_rgba(68,255,136,0.9)]" />
          <div className="absolute w-3 h-3 rounded-full bg-[#44ff88] bottom-12 left-20 opacity-80 shadow-[0_0_24px_8px_rgba(68,255,136,0.8)]" />
          <div className="absolute inset-8 border border-dotted border-neutral-800 rounded-3xl pointer-events-none" />
        </div>
      </div>
    </main>
  );
}
