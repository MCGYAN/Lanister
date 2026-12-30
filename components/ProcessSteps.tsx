const STEPS = [
  {
    title: 'Tell us your product needs',
    text: 'Share what you want to source.',
  },
  {
    title: 'We find and verify',
    text: 'We look for options based on your product, budget, and requirements.',
  },
  {
    title: 'Connect and negotiate',
    text: 'We link you with manufacturers so you can talk through the details.',
  },
  {
    title: 'You place your order',
    text: 'Move forward when the product details are clear to you.',
  },
];

export default function ProcessSteps() {
  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold text-brand-black md:text-3xl">How it works</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Four steps from first request to your order.
      </p>
      <ol className="mt-10 grid gap-10 sm:grid-cols-2">
        {STEPS.map((step, index) => (
          <li key={step.title} className="border-t border-[#E4D3B4] pt-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
              0{index + 1}
            </span>
            <h3 className="mt-3 font-heading text-lg font-semibold text-brand-black">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
