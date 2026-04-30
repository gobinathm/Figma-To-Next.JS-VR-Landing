import type { ImageAsset } from "@/types/content";

export const landingAssets = {
  avatars: [
    { src: "/assets/figma/landing-avatar-1.png", alt: "Community member portrait", width: 32, height: 32 },
    { src: "/assets/figma/landing-avatar-2.png", alt: "Community member portrait", width: 32, height: 32 },
    { src: "/assets/figma/landing-avatar-3.png", alt: "Community member portrait", width: 32, height: 32 },
    { src: "/assets/figma/landing-avatar-4.png", alt: "Community member portrait", width: 32, height: 32 }
  ] satisfies ImageAsset[],
  galleryLeft: { src: "/assets/figma/landing-gallery-left-inner.png", alt: "Woman wearing a virtual reality headset", width: 380, height: 560 },
  galleryCenter: { src: "/assets/figma/landing-gallery-center.png", alt: "Man reaching forward while wearing a VR headset", width: 382, height: 514 },
  heroPerson: { src: "/assets/figma/landing-hero-person.png", alt: "Person wearing a VR headset in cinematic lighting", width: 672, height: 477 },
  ringFront: { src: "/assets/figma/landing-hero-ring-front.svg", alt: "", width: 344, height: 224 },
  ringBack: { src: "/assets/figma/landing-hero-ring-back.svg", alt: "", width: 422, height: 304 }
} as const;

export const communityAssets = {
  cards: {
    metaverse: { src: "/assets/figma/community-card-metaverse.png", alt: "Mixed reality headset interface", width: 460, height: 358 },
    aiot: { src: "/assets/figma/community-card-aiot.png", alt: "Person wearing a VR headset in a futuristic interface", width: 460, height: 358 },
    hololens: { src: "/assets/figma/community-card-hololens.png", alt: "Person smiling in a white headset", width: 458, height: 360 },
    tpcastt: { src: "/assets/figma/community-card-tpcastt.png", alt: "Person pointing in a VR headset", width: 460, height: 360 }
  },
  video: { src: "/assets/figma/community-cta-video.png", alt: "Hands reaching toward a VR controller", width: 188, height: 124 },
  product: { src: "/assets/figma/community-product.png", alt: "Glowing hands interacting in virtual reality", width: 530, height: 349 },
  avatars: {
    denny: { src: "/assets/figma/community-avatar-denny.png", alt: "Denny Hilguston", width: 38, height: 38 },
    vani: { src: "/assets/figma/community-avatar-vani.png", alt: "Vani Pandey", width: 38, height: 38 },
    milly: { src: "/assets/figma/community-avatar-milly.png", alt: "Milly Singh", width: 38, height: 38 }
  },
  icons: {
    victory: { src: "/assets/figma/icon-victory.svg", alt: "", width: 54, height: 54 },
    together: { src: "/assets/figma/icon-together.svg", alt: "", width: 59, height: 38 },
    simpleA: { src: "/assets/figma/icon-simple-a.svg", alt: "", width: 38, height: 38 },
    simpleB: { src: "/assets/figma/icon-simple-b.svg", alt: "", width: 35, height: 28 },
    risk: { src: "/assets/figma/icon-risk.svg", alt: "", width: 50, height: 54 }
  }
} as const;
