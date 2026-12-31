export const DEFAULT_RECIPIENT = "Friend";
export const MAX_NAME_LENGTH = 40;
export const MAX_WISH_LENGTH = 160;
export const WISH_STORAGE_KEY = "midnight-experience-2027-wishes";

export interface ThemeWord {
  word: string;
  tagline: string;
  quote: string;
}

export const YEAR_WORDS_2027: ThemeWord[] = [
  {
    word: "New Start",
    tagline: "हर दिन एक नया chance",
    quote: "जो बीत गया वह lesson था, और जो आगे है वह आपकी सबसे अच्छी journey है।"
  },
  {
    word: "Growth",
    tagline: "हर कदम आगे",
    quote: "आपकी मेहनत और patience इस साल आपको नई heights तक पहुँचाएंगे।"
  },
  {
    word: "Peace",
    tagline: "मन का सुकून सबसे बड़ी दौलत",
    quote: "इस busy दुनिया में शांत मन और हँसती family ही असली happiness है।"
  },
  {
    word: "Happiness",
    tagline: "हर घर, हर पल रोशन",
    quote: "दुआ है कि इस साल आपके चेहरे की smile पहले से double हो जाए।"
  },
  {
    word: "Victory",
    tagline: "हौसलों की उड़ान",
    quote: "चुपचाप की गई आपकी हर effort अब shine करने वाली है।"
  },
  {
    word: "Blessings",
    tagline: "उम्मीद से भी ज़्यादा",
    quote: "आपके घर, work और रिश्तों में हमेशा प्यार और बरकत बनी रहे।"
  },
  {
    word: "Health",
    tagline: "स्वस्थ तन, खुशहाल मन",
    quote: "अच्छी health और अपनों का साथ ही सबसे बड़ा gift है।"
  },
  {
    word: "Courage",
    tagline: "हर challenge से बड़ा हौसला",
    quote: "जो dream आपने दिल में देखा है, अब उसे पूरा करने का time आ गया है।"
  },
  {
    word: "Love",
    tagline: "दिलों को जोड़ने वाला साल",
    quote: "रिश्तों की मिठास और अपनों की दुआएँ हर कदम आपके साथ रहें।"
  },
  {
    word: "Hope",
    tagline: "हर रात के बाद नया सवेरा",
    quote: "भरोसा रखिए, आने वाले दिन आपकी life में नई रोशनी लाएंगे।"
  },
  {
    word: "Success",
    tagline: "सपनों को मिलेगी मंज़िल",
    quote: "आप जिस goal पर focus करेंगे, इस साल वह आपके करीब आएगा।"
  },
  {
    word: "Shine",
    tagline: "आपकी पहचान, आपका अंदाज़",
    quote: "आपके होने से हर जगह और हर रिश्ता और भी bright हो जाता है।"
  }
];

export function sanitizeName(raw: string | null | undefined): string {
  if (!raw) return DEFAULT_RECIPIENT;
  const cleaned = raw
    .replace(/[<>{}[\]\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME_LENGTH);
  return cleaned || DEFAULT_RECIPIENT;
}

export function buildPersonalizedUrl(name: string, origin?: string): string {
  const base =
    origin ||
    (typeof window !== "undefined" ? window.location.origin : "https://yoursite.netlify.app");
  const url = new URL(base);
  const safe = sanitizeName(name);
  if (safe !== DEFAULT_RECIPIENT) {
    url.searchParams.set("name", safe);
  }
  return url.toString();
}

export function triggerFireworkBurst(xRatio?: number, yRatio?: number, count = 1): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("midnight:firework", {
      detail: { xRatio, yRatio, count }
    })
  );
}
