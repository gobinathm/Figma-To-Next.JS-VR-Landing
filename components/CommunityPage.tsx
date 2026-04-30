import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/Button";
import { FigmaImage } from "@/components/FigmaImage";
import { Header } from "@/components/Header";
import { communityAssets } from "@/lib/assets";
import { featureCards, testimonials, values } from "@/lib/content";
import type { FeatureCard, Testimonial, ValueItem } from "@/types/content";

function IntroBanner() {
  return (
    <section className="relative -mx-5 overflow-hidden border-b border-plasma/70 bg-[#5d4b94] px-5 py-7 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      <div className="page-shell grid items-center gap-5 px-0 sm:grid-cols-[1fr_auto]">
        <h1 className="max-w-[620px] font-display text-2xl font-semibold leading-tight text-white sm:text-4xl">
          Awesome experiences with virtual reality world
        </h1>
        <div className="relative h-[82px] w-[145px] overflow-hidden rounded-bl-xl rounded-br-xl rounded-tl-xl rounded-tr-[32px]">
          <FigmaImage asset={communityAssets.video} priority className="size-full object-cover" sizes="145px" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-9 place-items-center rounded-full bg-white/75 text-plasma backdrop-blur-sm">
              <Play size={17} fill="currentColor" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

function FeatureTile({ card }: { card: FeatureCard }) {
  return (
    <article className="group relative aspect-[230/179] overflow-hidden rounded-[5px] border border-white/20 bg-white/10">
      <FigmaImage asset={card.image} className="size-full transition duration-300 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
      <div className="absolute bottom-0 left-0 w-[55%] rounded-bl-[5px] bg-white/20 px-5 py-4 backdrop-blur-md">
        <p className="font-roboto text-xs font-medium text-plasma">{card.label}</p>
        <h3 className="mt-1 font-roboto text-base font-bold text-white md:text-black">{card.title}</h3>
        <p className="mt-2 text-[11px] leading-snug text-[#efdede]">{card.description}</p>
      </div>
    </article>
  );
}

function Testimonials() {
  return (
    <section className="glass-panel rounded-lg px-5 py-10 sm:px-8 lg:px-12">
      <h2 className="text-center font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
        What our clients say
      </h2>
      <p className="mx-auto mt-5 max-w-[520px] text-center text-sm leading-relaxed tracking-[-0.02em] text-white/85">
        See what our customer say about us. It really matter for us. How good or bad we will make ir for evaluation to make EhyalLive better.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.handle} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="glass-panel rounded-lg p-5">
      <div className="text-sm font-bold tracking-[0.07em] text-[#f7b603]">
        starstar <span className="text-[#e4e5e7]">star</span>
      </div>
      <p className="mt-4 min-h-[70px] text-xs leading-relaxed tracking-[-0.02em] text-white">{testimonial.quote}</p>
      <div className="mt-5 flex items-center gap-3">
        <Image src={testimonial.avatar.src} alt={testimonial.avatar.alt} width={38} height={38} className="size-9 rounded-full object-cover" />
        <div>
          <p className="text-xs font-medium text-white">{testimonial.name}</p>
          <p className="text-xs font-medium text-rose">{testimonial.handle}</p>
        </div>
      </div>
    </article>
  );
}

function ValueCard({ value }: { value: ValueItem }) {
  return (
    <div className="grid justify-items-center gap-2 text-center">
      <span className="relative grid h-12 w-16 place-items-center">
        <FigmaImage asset={value.icon} className="max-h-11 w-auto object-contain" sizes="64px" />
        {value.extraIcon ? <FigmaImage asset={value.extraIcon} className="absolute top-0 max-h-8 w-auto object-contain" sizes="40px" /> : null}
      </span>
      <p className="text-xs font-semibold tracking-[0.03em] text-white">{value.label}</p>
    </div>
  );
}

function ValuesSection() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div>
        <h2 className="max-w-[360px] font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-white">
          Our company values culture
        </h2>
        <p className="mt-6 max-w-[420px] text-base leading-relaxed tracking-[0.02em] text-white/85">
          We specialize in creating visual identities for products and branda in your company.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-10 gap-y-9">
        {values.map((value) => (
          <ValueCard key={value.label} value={value} />
        ))}
      </div>
    </section>
  );
}

function ProductCta() {
  return (
    <section className="glass-panel relative overflow-hidden rounded-lg px-6 py-8 sm:px-9 lg:px-12">
      <div className="relative z-10 max-w-[320px]">
        <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-white">
          Explore product in <br /> new way <ArrowRight className="inline-block text-plasma" size={22} />
        </h2>
        <p className="mt-5 font-oswald text-sm leading-tight tracking-[0.04em] text-white/85">
          We specialize in creating visual identities for products and branda in your company.
        </p>
        <form className="mt-6 flex max-w-[280px] gap-4">
          <label className="sr-only" htmlFor="community-email">
            Your Email
          </label>
          <input
            id="community-email"
            type="email"
            placeholder="Your Email"
            className="min-w-0 flex-1 rounded-[2px] border border-plasma/25 bg-glass-panel px-4 py-2 text-xs text-white placeholder:text-[#e0a3c9]/60 focus:outline-none focus:ring-1 focus:ring-plasma"
          />
          <Button type="submit" className="px-5 py-2 text-xs">
            Start <ArrowRight size={13} />
          </Button>
        </form>
      </div>
      <FigmaImage
        asset={communityAssets.product}
        className="absolute bottom-0 right-0 h-full w-[58%] object-cover opacity-80 mix-blend-screen max-sm:opacity-35"
        sizes="(min-width: 1024px) 520px, 60vw"
      />
    </section>
  );
}

export function CommunityPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-void">
      <Header />
      <div className="orb -left-52 top-[280px] h-[520px] w-[520px] bg-plasma/30" />
      <div className="orb -right-44 top-[720px] h-[420px] w-[420px] bg-plasma/20" />

      <div className="page-shell relative z-10 pt-24">
        <IntroBanner />

        <section className="py-14">
          <h2 className="mb-8 font-display text-3xl font-black leading-tight text-white">
            Mixed Reality Headsets
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featureCards.map((card) => (
              <FeatureTile key={card.title} card={card} />
            ))}
          </div>
        </section>

        <div className="space-y-16 pb-16">
          <Testimonials />
          <ValuesSection />
          <ProductCta />
        </div>
      </div>
    </main>
  );
}
