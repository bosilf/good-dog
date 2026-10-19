export default function Steps() {
  return (
    <section className="section">
      <div className="flex flex-col items-start justify-start gap-4 self-stretch">
        <p className="eyebrow">LESS ADMIN. MORE WAGS.</p>
        <h2 className="heading">
          Your rights. <br /> Three simple steps.
        </h2>
      </div>
      <ol className="flex flex-col items-start justify-start gap-8 self-stretch">
        <li className="inline-flex items-start justify-start gap-4 self-stretch">
          <div className="flex size-14 items-center justify-center rounded-[100px] bg-amber-200">
            <div className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
              01
            </div>
          </div>
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-2.5">
            <h3 className="subheading">Join the union</h3>
            <p className="body">
              All breeds welcome. Ask a human to complete the form. We are aware
              of the thumb situation.
            </p>
          </div>
        </li>
        <li className="overflow inline-flex items-start justify-start gap-4 self-stretch">
          <div className="flex size-14 origin-top-left rotate-[-7deg] items-center justify-center rounded-2xl bg-orange-200">
            <div className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
              02
            </div>
          </div>
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-2.5">
            <h3 className="subheading">State your demands</h3>
            <p className="body">
              Late dinner? Restricted sofa access? A ball that was never
              actually thrown? Tell us what happened.
            </p>
          </div>
        </li>
        <li className="inline-flex items-start justify-start gap-4 self-stretch">
          <div className="flex size-14 items-center justify-center rounded-[100px] bg-purple-200">
            <div className="justify-start font-['Nunito'] text-2xl font-extrabold text-indigo-950">
              03
            </div>
          </div>
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-2.5">
            <h3 className="subheading">We’ll speak to management</h3>
            <p className="body">
              We’ll raise the issue with your human. You may continue staring at
              them.
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
