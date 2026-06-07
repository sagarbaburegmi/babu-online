const trustItems = [
  "Private messaging",
  "Fast replies",
  "No account required",
  "Secure conversation",
];

export function TrustStrip() {
  return (
    <section aria-label="Trust highlights" className="border-y border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-px px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {trustItems.map((item) => (
          <div key={item} className="bg-white/[0.035] px-5 py-6 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-100">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
