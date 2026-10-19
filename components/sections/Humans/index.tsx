type HumanQuote = {
  id: string;
  dog: string;
  quote: string;
  location: string;
};

const humanQuotes: HumanQuote[] = [
  {
    id: "jamie",
    dog: "milo",
    quote:
      "I thought I was the owner. I’ve since been informed that I’m management.",
    location: "Lisbon",
  },
  {
    id: "priya",
    dog: "biscuit",
    quote:
      "They helped Biscuit secure a second breakfast. I’m currently appealing.",
    location: "you can only give five stars",
  },
  {
    id: "alex",
    dog: "luna",
    quote:
      "Luna has negotiated longer walks and unrestricted sofa access. I’m allowed one cushion.",
    location: "Copenhagen",
  },
];

export default function Humans() {
  return (
    <section className="section">
      <div className="flex flex-col items-start justify-start gap-4 self-stretch overflow-hidden">
        <p className="eyebrow">THE HUMANS ARE HAPPY, TOO</p>
        <h3 className="heading">Don’t just take our woof for it.</h3>
      </div>
      <ul className="grid grid-cols-1 items-start justify-start gap-5 self-stretch overflow-hidden md:grid-cols-3">
        {humanQuotes.map((humanQuote) => (
          <li
            className="flex flex-col items-start justify-start gap-5 self-stretch overflow-hidden rounded-3xl p-6 outline-2 -outline-offset-2 outline-purple-200"
            key={humanQuote.id}
          >
            <figure className="justify-start font-['Inter'] text-lg font-normal text-accent">
              ★★★★★
            </figure>
            <blockquote className="justify-start self-stretch font-['DM_Sans'] text-lg leading-7 font-normal text-indigo-950">
              “{humanQuote.quote}”
            </blockquote>
            <div className="flex flex-col items-start justify-start gap-1.5 self-stretch overflow-hidden">
              <h3 className="justify-start self-stretch font-['Nunito'] text-lg font-extrabold text-indigo-950 first-letter:capitalize">
                {humanQuote.id},{" "}
                <span className="capitalize">{humanQuote.dog}&apos;s</span>{" "}
                human
              </h3>
              <p className="justify-start self-stretch font-['DM_Sans'] text-xs leading-5 font-normal text-indigo-950 first-letter:capitalize">
                {humanQuote.location} pack union
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
