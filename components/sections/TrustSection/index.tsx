export default function TrustSection() {
  return (
    <section className="inline-flex flex-col items-start justify-start gap-5 self-stretch overflow-hidden bg-amber-200 px-6 py-8 sm:flex-row">
      <h2 className="justify-start self-stretch font-['Nunito'] text-2xl leading-7 font-extrabold text-indigo-950">
        Good people. <br />
        Very good dogs.
      </h2>
      <ul className="custom-list flex flex-col gap-2 self-stretch">
        <li>5/5 from dog parents</li>
        <li>2,000+ empowered dogs</li>
        <li>100% increase in treats</li>
      </ul>
    </section>
  );
}
