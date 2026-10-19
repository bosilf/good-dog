import DogGallery from "@/components/DogGallery";

export default function Testimonials() {
  return (
    <section className="section bg-surface-violet">
      <div>
        <p className="eyebrow">meet some very good dogs</p>
        <h2 className="heading">Every dog has a case</h2>
      </div>
      <p>
        From pulling on the lead to finding a happy rhythm, one walk at a time.
      </p>
      <DogGallery />
    </section>
  );
}
