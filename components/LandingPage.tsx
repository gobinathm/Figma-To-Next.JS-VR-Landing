import Image from "next/image";
import { Button } from "@/components/Button";
import { FigmaImage } from "@/components/FigmaImage";
import { Header } from "@/components/Header";
import { landingAssets } from "@/lib/assets";

function HeroVisual() {
  return (
    <div className="relative mx-auto mt-10 aspect-[421/492] w-full max-w-[520px] lg:mt-0">
      <div className="absolute right-0 top-3 z-30 grid size-16 grid-cols-2 place-items-center text-white md:size-20">
        <span className="size-4 rotate-45 rounded-[2px] bg-white md:size-5" />
        <span className="size-2.5 rotate-45 rounded-[2px] bg-white md:size-3" />
        <span className="size-2.5 rotate-45 rounded-[2px] bg-white md:size-3" />
        <span className="size-4 rotate-45 rounded-[2px] bg-white md:size-5" />
      </div>

      <div className="absolute bottom-[11%] left-[12%] h-[66%] w-[74%] rounded-b-full bg-grape" />
      <div className="absolute left-[7%] top-[31%] h-[66%] w-[74%] rounded-b-full bg-[#5d4791]" />

      <FigmaImage
        asset={landingAssets.ringBack}
        priority
        className="absolute left-0 top-[5%] z-10 h-[56%] w-full object-contain"
        sizes="(min-width: 1024px) 520px, 90vw"
      />
      <FigmaImage
        asset={landingAssets.heroPerson}
        priority
        className="absolute left-[7%] top-[13%] z-20 h-[49%] w-[80%] rounded-[28px] object-cover object-top"
        sizes="(min-width: 1024px) 480px, 80vw"
      />
      <FigmaImage
        asset={landingAssets.ringFront}
        priority
        className="absolute left-[6%] top-[17%] z-30 h-[43%] w-[78%] object-contain"
        sizes="(min-width: 1024px) 420px, 80vw"
      />

      <div className="absolute bottom-[18%] left-[12%] right-[8%] z-40 text-center">
        <h2 className="font-display text-[20px] font-extrabold leading-tight text-white sm:text-2xl">
          Cinematic Virtual Reality
        </h2>
        <div className="mx-auto my-7 h-px w-[42%] bg-white/80" />
        <p className="mx-auto max-w-[260px] text-[12px] leading-tight text-white">
          Let&apos;s be the best for more real and effective results and ready to explore the limitless world that we have prepared for you.
        </p>
      </div>
    </div>
  );
}

function OnlineUsers() {
  return (
    <div className="flex items-center gap-5">
      <div className="flex -space-x-3">
        {landingAssets.avatars.map((asset) => (
          <Image
            key={asset.src}
            src={asset.src}
            alt={asset.alt}
            width={32}
            height={32}
            className="size-10 rounded-full border-2 border-[#100516] object-cover sm:size-8"
          />
        ))}
      </div>
      <span className="size-2.5 rounded-full bg-white" />
      <span className="text-xs font-semibold text-white">400k people online</span>
    </div>
  );
}

function Gallery() {
  return (
    <section id="features" className="page-shell relative z-10 grid gap-10 pb-20 pt-6 md:grid-cols-[1fr_0.9fr] md:items-end lg:gap-20 lg:pb-24">
      <div className="grid gap-8 sm:grid-cols-2 sm:items-end">
        <div className="relative mx-auto aspect-[205/302] w-full max-w-[300px] border border-[#d89cf5] p-3">
          <FigmaImage asset={landingAssets.galleryLeft} className="size-full object-cover" sizes="300px" />
        </div>
        <div className="relative mx-auto aspect-[207/277] w-full max-w-[300px] border border-[#d89cf5] p-3 sm:translate-y-16">
          <FigmaImage asset={landingAssets.galleryCenter} className="size-full object-cover" sizes="300px" />
        </div>
      </div>

      <div id="experience" className="max-w-[340px] md:pb-10">
        <h2 className="font-display text-2xl font-black leading-[1.35] text-white sm:text-3xl">
          New Experience In Playing Game
        </h2>
        <p className="mt-7 text-sm leading-relaxed text-white/85">
          You can try playing the game with a new style and of course a more real feel, like you are the main character in your game and adventure in this new digital world.
        </p>
        <Button href="/community" className="mt-7">
          Get it Now
        </Button>
      </div>
    </section>
  );
}

export function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-vr-page shadow-figma">
      <Header />
      <div className="orb -left-48 top-64 h-[650px] w-[650px] bg-plasma/30" />
      <div className="orb -right-48 top-80 h-[640px] w-[640px] bg-plasma/25" />
      <div className="orb left-16 -top-60 h-[540px] w-[540px] bg-plasma/20" />

      <section className="page-shell relative z-10 grid min-h-[690px] gap-8 pt-28 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:pt-20">
        <div className="max-w-[480px]">
          <h1 className="font-display text-[40px] font-black leading-[1.24] text-white sm:text-5xl lg:text-[55px]">
            Let&apos;s Explore Three-Dimensional visual
          </h1>
          <p className="mt-8 max-w-[470px] text-sm leading-relaxed text-white/85 sm:text-base">
            With virtual technology you can see the digital world feel more real and you can play the game with a new style.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-7">
            <Button href="/community">Get it Now</Button>
            <a href="#features" className="text-sm font-bold text-white transition hover:text-plasma">
              Explore Device
            </a>
          </div>
          <div className="mt-12">
            <OnlineUsers />
          </div>
        </div>
        <HeroVisual />
      </section>

      <Gallery />
    </main>
  );
}
