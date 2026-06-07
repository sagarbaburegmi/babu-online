const steps = [
  {
    title: "Visit the website",
    description: "Visitors arrive on a focused page built to feel premium and trustworthy.",
  },
  {
    title: "Click the chat button",
    description: "Every main call to action opens the tawk.to widget when it is ready.",
  },
  {
    title: "Send your private message",
    description: "The conversation starts without complicated forms or a forced signup.",
  },
  {
    title: "Get a reply directly",
    description: "You can respond through your tawk.to dashboard or mobile app.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#0b0709] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-200">
            How it works
          </p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            A simple route from visitor interest to private conversation.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6"
            >
              <span className="text-sm font-black text-amber-200">
                Step {index + 1}
              </span>
              <h3 className="mt-5 text-2xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
