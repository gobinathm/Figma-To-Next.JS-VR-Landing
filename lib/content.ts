import { communityAssets } from "@/lib/assets";
import type { FeatureCard, NavItem, Testimonial, ValueItem } from "@/types/content";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Company", href: "/#experience" },
  { label: "Features", href: "/#features" },
  { label: "Community", href: "/community" }
];

export const featureCards: FeatureCard[] = [
  {
    title: "Metaverse",
    label: "Three Dimensional visual",
    description: "A Network of 3D virtual worlds focused on social connection.",
    image: communityAssets.cards.metaverse
  },
  {
    title: "AIoT",
    label: "AIoT",
    description: "AI and IoT are both emerging innovative technologies with a lot of potentials.",
    image: communityAssets.cards.aiot
  },
  {
    title: "HoloLens",
    label: "HoloLens",
    description: "HoloLens display information, blend with the real world, or even simulate a virtual world.",
    image: communityAssets.cards.hololens
  },
  {
    title: "TPCASTT",
    label: "TPCASTT",
    description: "Method is great to start students reading and inferring with little assistance from the instructor.",
    image: communityAssets.cards.tpcastt
  }
];

export const testimonials: Testimonial[] = [
  {
    quote: "I know in real-time where the money is spent, and I do not have to lend out the company credit card anymore. What a relief!",
    name: "Denny Hilguston",
    handle: "@denny.hill",
    avatar: communityAssets.avatars.denny
  },
  {
    quote: "VISUALS are much better. The improvements in optics and resolution are much more than a modern console generation leap.",
    name: "Vani Pandey",
    handle: "@vani.pandey",
    avatar: communityAssets.avatars.vani
  },
  {
    quote: "I can actually see the improvement in the graphics, not having the external sensors is a big plus.",
    name: "Milly Singh",
    handle: "@milly.singh",
    avatar: communityAssets.avatars.milly
  }
];

export const values: ValueItem[] = [
  { label: "Be Sincere", icon: communityAssets.icons.victory },
  { label: "Stronger together", icon: communityAssets.icons.together },
  { label: "Keep it simple", icon: communityAssets.icons.simpleA, extraIcon: communityAssets.icons.simpleB },
  { label: "Take intelligent risks", icon: communityAssets.icons.risk }
];
