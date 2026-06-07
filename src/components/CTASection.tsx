import { ChatButton } from "@/components/ChatButton";

export function CTASection() {
  return (
    <section className="bg-[#090507] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] border border-amber-200/20 bg-[radial-gradient(circle_at_15%_20%,rgba(245,166,35,0.24),transparent_32%),linear-gradient(120deg,#16070d,#4a0d1a_50%,#12090a)] p-8 shadow-[0_0_60px_rgba(214,36,70,0.2)] sm:p-12 lg:p-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-200">
              Ready to talk
            </p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
              Have a question? Send me a private message now.
            </h2>
          </div>
          <ChatButton className="shrink-0">Open Chat</ChatButton>
        </div>
      </div>
    </section>
  );
}
