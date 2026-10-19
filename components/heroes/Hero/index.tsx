import HeroMessage from "@/components/heroes/HeroMessage";
import HeroPhotograph from "../HeroPhotograph";
import Bobo from "@/public/images/bobo.jpeg";

export default function Hero() {
  return (
    <section className="section-hero">
      <HeroMessage
        title="Good dogs. Better conditions."
        tag="All breeds represented"
        description="Longer walks. Fairer treats. A clear explanation of where the ball went. We represent dogs in ongoing negotiations with their humans."
      />
      <HeroPhotograph
        img={Bobo}
        description="Senior union representative. Paid in cheese."
        title="Hi, I’m Bobo!"
      />
    </section>
  );
}
