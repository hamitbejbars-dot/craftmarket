import SectionTitle from "./SectionTitle";

const benefits = [
  { icon: "✋", title: "Truly handmade", text: "Every item is made by an independent craftsperson, not in a factory." },
  { icon: "🌿", title: "Natural materials", text: "Wool, clay, wood, silver and wax — durable and repairable." },
  { icon: "📍", title: "Local makers", text: "Support small studios and workshops of your region." },
  { icon: "🎁", title: "Gift ready", text: "Unique pieces that are easy to wrap and hard to find elsewhere." },
];

export default function Benefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="bg-[#f3ece1] py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div id="benefits-title"><SectionTitle title="Why CraftMarket" /></div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li key={b.title} className="rounded-2xl border border-line bg-surface p-5">
              <span aria-hidden="true" className="text-3xl">{b.icon}</span>
              <h3 className="mt-3 text-lg font-bold">{b.title}</h3>
              <p className="mt-1 text-sm text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
