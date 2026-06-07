import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#070406] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-amber-300/45 bg-amber-300 text-sm font-black text-black">
              BO
            </span>
            <span className="text-lg font-black text-white">{siteConfig.name}</span>
          </div>
          <p className="mt-5 leading-7 text-zinc-400">
            {siteConfig.description}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-flex text-sm font-bold text-amber-200 transition hover:text-amber-100"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="grid gap-4 text-sm text-zinc-400 sm:grid-cols-3 lg:text-right">
          <a href="#" className="transition hover:text-amber-200">
            Privacy Policy
          </a>
          <a href="#" className="transition hover:text-amber-200">
            Terms
          </a>
          <p>Copyright 2026 {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
