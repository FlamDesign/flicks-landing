// Content for the landing page. Stills stand in for the Flicks until the videos are made.

import type { Ad } from "./flick"

export type FlickSet = { id: string; ratio: string; shot: string; names: string[] }

const set = (id: string, ratio: string, shot: string, names: string[]): FlickSet => ({ id, ratio, shot, names })

export const SETS = {
  sneaker: set("sneaker", "9/16", "A runner's foot lands on a wet city curb", ["Red runner", "Black trail", "Cream retro", "Lime racer"]),
  drink: set("drink", "9/16", "A hand lifts a cold can out of ice", ["Cola", "Lemon-lime", "Orange", "Zero sugar"]),
  headphone: set("headphone", "4/3", "Headphones on a stand under a moving light", ["Matte black", "Pearl", "Studio", "Gaming"]),
  lipstick: set("lipstick", "4/5", "A hand twists up a lipstick beside its swatch", ["Classic red", "Nude pink", "Berry plum", "Coral"]),
  car: set("car", "16/9", "A car takes a coastal bend at golden hour", ["Compact SUV", "Electric sedan", "Off-roader", "City hatchback"]),
  jacket: set("jacket", "1/1", "A model turns once in a studio", ["Tan trench", "Leather biker", "Denim", "Olive puffer"]),
  travel: set("travel", "9/16", "A traveler opens the hotel curtains", ["Beach", "Alps", "Skyline", "Dunes"]),
  card: set("card", "9/16", "A hand taps a card on a cafe reader", ["Navy", "Gold", "Black", "Teal"]),
  dress: set("dress", "9/16", "A creator spins toward the mirror", ["Red slip", "Black sequin", "Floral", "Emerald wrap"]),
} satisfies Record<string, FlickSet>

export const img = (s: FlickSet, i: number) => `/img/${s.id}${i + 1}.jpg`

export const NUMBERS = [
  ["4x", "higher ROAS"],
  ["3x", "higher watch time"],
  ["70%", "higher brand recall"],
  ["20%", "interaction rate"],
] as const

export const INDUSTRIES: { label: string; set: FlickSet; caption: string; ad: Ad }[] = [
  { label: "Fashion", set: SETS.sneaker, caption: "Four sneakers, one shot", ad: { brand: "Kestrel", headline: "Run the city", sub: "The fall drop, in four colorways", cta: "Shop the drop", switcher: "tiles" } },
  { label: "Food and drink", set: SETS.drink, caption: "Four flavors, one shot", ad: { brand: "Kola Nova", headline: "Pick your cold one", sub: "Four flavors. Zero waiting.", cta: "Find a store", switcher: "pills" } },
  { label: "Cars", set: SETS.car, caption: "Four cars, one road", ad: { brand: "Solane Motors", headline: "Find your Solane", sub: "The 2027 range is here", cta: "Build yours", switcher: "rail" } },
  { label: "Beauty", set: SETS.lipstick, caption: "Four shades, one hand", ad: { brand: "Maison Lune", headline: "Velvet Matte", sub: "One lipstick. Four shades.", cta: "Add to bag", switcher: "swatches", tone: "serif" } },
  { label: "Consumer electronics", set: SETS.headphone, caption: "Four headphones, one light", ad: { brand: "Auren Audio", headline: "Hear it your way", sub: "From $149", cta: "Shop the range", switcher: "tiles" } },
  { label: "Travel", set: SETS.travel, caption: "Four destinations, one window", ad: { brand: "Halden Hotels", headline: "Wake up somewhere new", sub: "Four stays, one tap apart", cta: "Book a stay", switcher: "pills", tone: "serif" } },
  { label: "Finance", set: SETS.card, caption: "Four cards, one tap", ad: { brand: "Alder Bank", headline: "One tap. Your way to pay.", sub: "No annual fee", cta: "Get the card", switcher: "swatches" } },
]

export const FACTS = [
  ["Instant switch", "Zero latency between versions. The cut lands on the same moment of the video."],
  ["Products, people or scenes", "Change what is shown, who shows it, where it happens, or all three."],
  ["People stay longer", "Viewers watch 3x longer when they choose what they see."],
] as const

export type Placement = {
  label: string
  frame: "feed" | "story" | "banner" | "pdp" | "hero" | "post"
  set: FlickSet
  brand: string
  headline: string
  sub: string
  cta: string
  today: string
  flicks: string
}

export type Group = {
  label: string
  gets: [string, string]
  logos: [string, string, boolean?][] // file, name, show the name beside an icon
  stat?: [string, string]
  placements: Placement[]
}

export const GROUPS: Group[] = [
  {
    label: "Ads",
    gets: ["Programmatic and in-app ads.", "You get ad tags to paste into your ad platform."],
    logos: [["dv360.svg", "Display & Video 360", true], ["thetradedesk.svg", "The Trade Desk"], ["amazonads.svg", "Amazon DSP"], ["googleadmanager.png", "Google Ad Manager", true], ["admob.svg", "AdMob"], ["unity.svg", "Unity Ads"]],
    stat: ["4x", "higher ROAS"],
    placements: [
      { label: "Catalog ad", frame: "feed", set: SETS.jacket, brand: "Arden & Vale", headline: "The Fall Outerwear Edit", sub: "Free shipping over $150", cta: "Shop now", today: "Four stills in a row. Most people see the first one.", flicks: "One video. Four jackets, on the same model, in the same turn." },
      { label: "Video ad", frame: "story", set: SETS.drink, brand: "Kola Nova", headline: "Pick your cold one", sub: "Four flavors. Zero waiting.", cta: "Find a store", today: "One video, one flavor. The rest of the range waits for another ad.", flicks: "The same eight seconds, with every flavor one tap away." },
      { label: "Display banner", frame: "banner", set: SETS.headphone, brand: "Auren Audio", headline: "Hear it your way", sub: "From $149", cta: "Shop the range", today: "A still image in a box. Easy to scroll past.", flicks: "The same 300 × 250 slot, now a video people can switch." },
    ],
  },
  {
    label: "Sites and apps",
    gets: ["Banners and product pages.", "You get one HTML snippet, or the SDK for apps."],
    logos: [["shopify.svg", "Shopify", true], ["wix.svg", "Wix"], ["webflow.svg", "Webflow"], ["wordpress.svg", "WordPress", true], ["react.svg", "React", true], ["apple.svg", "iOS", true], ["android.svg", "Android", true]],
    placements: [
      { label: "Product page", frame: "pdp", set: SETS.lipstick, brand: "Maison Lune", headline: "Velvet Matte Lipstick", sub: "$32", cta: "Add to bag", today: "A photo gallery. Each shade is another click and another load.", flicks: "Every shade in motion, in the same hand, on one tap." },
      { label: "Website banner", frame: "hero", set: SETS.car, brand: "Solane Motors", headline: "Find your Solane", sub: "The 2027 range is here", cta: "Build yours", today: "One model gets the homepage. The others sit behind a menu.", flicks: "The whole range takes the same bend, in the same banner." },
    ],
  },
  {
    label: "Links",
    gets: ["Brand and creator content.", "You get a link that works anywhere a link can go."],
    logos: [["instagram.svg", "Instagram", true], ["tiktok.svg", "TikTok"], ["youtube.svg", "YouTube", true], ["linkedin.svg", "LinkedIn", true], ["x.svg", "X"], ["whatsapp.svg", "WhatsApp", true]],
    placements: [
      { label: "Social post", frame: "post", set: SETS.dress, brand: "maya.styles", headline: "Get ready with me: four looks for Friday", sub: "Tap to change the dress", cta: "Shop the looks", today: "One outfit per post, or a jump cut people cannot control.", flicks: "Followers flip through the dresses themselves, mid-spin." },
    ],
  },
]

export const FAQ = [
  ["How is it different from other interactive video ads?", "Most are built by hand as layers on top of one video. In a Flick the video itself changes, so the switch is instant and it looks like film, not like a menu."],
  ["Do I need my own footage?", "No. Start from a prompt or a product link. You can also bring your own clips, as long as they share the same size, length and motion."],
  ["How much work is the setup?", "Very little. To share a Flick, copy its link. To run it as an ad, paste the tag we give you into your ad platform, the same way you add any third-party ad. To put it on a website, paste one line of code where the video should appear."],
  ["Does it hold up at scale?", "Yes. Flicks is built for enterprise scale, from large ad campaigns to high-traffic pages."],
  ["What can I change between versions?", "The product, the person, the scene, or a mix. The shot and its motion stay the same, which is what makes the switch feel instant."],
  ["What do credits pay for?", "Credits are spent only when videos are generated. You see how many a Flick will use before you confirm, so there are no surprises."],
] as const

export const BRAND_LOGOS: [string, string, string?][] = [
  ["google.svg", "Google"], ["samsung.svg", "Samsung"], ["lego.svg", "Lego", "lg"], ["acer.svg", "Acer"], ["statefarm.svg", "State Farm"], ["diageo.svg", "Diageo"], ["hyundai.svg", "Hyundai"],
  ["mcdonalds.svg", "McDonald's"], ["salesforce.svg", "Salesforce", "sq"], ["omnicom.png", "Omnicom"], ["wpp.svg", "WPP", "wp"], ["dentsu.svg", "Dentsu"], ["havas.svg", "Havas"],
]

export const TOPICS = ["Flicks for my brand", "Flicks for my clients", "Enterprise or bulk pricing", "Something else"]
