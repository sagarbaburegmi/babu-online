import { ChatButton } from "@/components/ChatButton";
import { navItems, siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Babu Online home">
          <span className="grid size-11 place-items-center rounded-full border border-amber-300/45 bg-[radial-gradient(circle_at_35%_25%,#fff1b8,#f5a623_38%,#7a101f_76%,#12070b)] text-sm font-black text-black shadow-[0_0_30px_rgba(245,166,35,0.35)]">
            BO
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-black text-white">{siteConfig.name}</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-amber-200/70">
              .online
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-amber-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ChatButton variant="header" className="min-h-11 px-4 text-xs">
          Message Me
        </ChatButton>
      </div>
    </header>
  );
}
