import { FeatureCard } from "@/components/FeatureCard";

const features = [
  {
    title: "Private 1-on-1 messaging",
    description:
      "Visitors can start a direct chat that keeps the conversation focused and personal.",
    marker: "01",
  },
  {
    title: "Works on every screen",
    description:
      "Responsive layouts keep the experience sharp on phones, tablets, and desktops.",
    marker: "02",
  },
  {
    title: "Fast response experience",
    description:
      "Clear calls to action shorten the path from question to conversation.",
    marker: "03",
  },
  {
    title: "Simple visitor form",
    description:
      "tawk.to can collect the details you need before a chat begins.",
    marker: "04",
  },
  {
    title: "No complicated signup",
    description:
      "Visitors do not need to create an account to send a message.",
    marker: "05",
  },
  {
    title: "Powered by live chat",
    description:
      "The reusable integration is ready for your own tawk.to property and widget IDs.",
    marker: "06",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-black px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-red-300">
              Features
            </p>
            <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
              Built for confidence, clarity, and quick contact.
            </h2>
          </div>
          <p className="max-w-xl leading-7 text-zinc-400">
            The site borrows the polish of luxury entertainment design while
            staying clear: this is a private messaging website, not a gambling
            product.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
