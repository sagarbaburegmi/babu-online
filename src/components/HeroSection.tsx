import { ChatButton } from "@/components/ChatButton";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#070406] px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-40"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_20%,rgba(214,36,70,0.28),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(245,166,35,0.2),transparent_30%),linear-gradient(135deg,#050304_0%,#14080d_44%,#050304_100%)]" />
      <div className="absolute inset-x-0 top-20 -z-10 h-px bg-gradient-to-r from-transparent via-amber-200/50 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-48 w-[110%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(245,166,35,0.18),transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-amber-300/25 bg-amber-200/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-200">
            {siteConfig.tagline}
          </p>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Premium private messaging for your .online presence.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Give visitors a polished place to reach you directly. No accounts,
            no public forms, and no gambling features--just a fast private chat
            experience wrapped in a luxury entertainment-inspired design.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ChatButton>Start Private Chat</ChatButton>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:border-amber-200/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-[conic-gradient(from_210deg,rgba(245,166,35,0.36),rgba(214,36,70,0.3),rgba(255,255,255,0.08),rgba(245,166,35,0.36))] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/12 bg-[#10090d]/90 p-5 shadow-2xl">
            <div className="rounded-[1.2rem] border border-amber-200/20 bg-[linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-5">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-200">
                    Live chat preview
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">Ready when visitors are</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">
                  Online
                </span>
              </div>

              <div className="space-y-4">
                <div className="max-w-[82%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/10 p-4 text-sm text-zinc-200">
                  Hi, I have a private question about your service.
                </div>
                <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-amber-200 to-red-500 p-4 text-sm font-semibold text-black shadow-[0_0_28px_rgba(245,166,35,0.25)]">
                  Absolutely. Send your message here and I will reply directly.
                </div>
                <div className="rounded-2xl border border-amber-200/20 bg-black/35 p-4">
                  <div className="mb-3 h-3 w-24 rounded-full bg-zinc-600" />
                  <div className="h-12 rounded-xl border border-white/10 bg-white/5" />
                  <div className="mt-3 h-10 rounded-xl bg-amber-300/90" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
