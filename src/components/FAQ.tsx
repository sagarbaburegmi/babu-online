const faqs = [
  {
    question: "Do I need an account?",
    answer: "No. You can send a message through the live chat without creating an account.",
  },
  {
    question: "Is the chat private?",
    answer:
      "The chat is designed for private 1-on-1 contact between you and the site owner.",
  },
  {
    question: "Can I message from my phone?",
    answer:
      "Yes. The page and tawk.to widget are designed to work on mobile and desktop screens.",
  },
  {
    question: "When will I get a reply?",
    answer:
      "Reply times depend on availability, but the live chat experience is built for fast direct responses.",
  },
  {
    question: "Is this a gambling website?",
    answer:
      "No. This is only a private messaging website. It does not include betting, deposits, withdrawals, games, bonuses, sweepstakes, wagering, or gambling functionality.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-black px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-200">
            FAQ
          </p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Clear answers before the first message.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.045]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-bold text-white">
                {faq.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-amber-200/25 text-amber-200 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-zinc-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
