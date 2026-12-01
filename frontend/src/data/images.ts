export interface SiteImage {
  src: string;
  alt: string;
  /** CSS object-position, used when the photo is cropped. */
  position?: string;
}

export const images = {
  sigiriya: { src: "/images/sigiriya_hero.jpg", alt: "Aerial view of Sigiriya Lion Rock Fortress" },
  elephants: { src: "/images/elephants.jpg", alt: "Herd of wild Asian elephants" },
  train: { src: "/images/ella_train.jpg", alt: "Blue train crossing the Nine Arch Bridge in Ella" },
  beach: { src: "/images/beach.jpg", alt: "Tropical beach with traditional fishing boats" },
  deer: { src: "/images/sambar_deer.jpg", alt: "Sambar deer in the misty highlands" },
  perahera: { src: "/images/kandy_perahera.jpg", alt: "Illuminated elephants and dancers in the Kandy Esala Perahera", position: "50% 35%" },
  tusker: { src: "/images/tusker_water.jpg", alt: "Tusked elephant wading through shallow water", position: "50% 30%" },
  leopard: { src: "/images/leopard_branch.jpg", alt: "Leopard resting along a tree branch", position: "40% 55%" },
  peacocks: { src: "/images/peacocks.jpg", alt: "Peacocks on grass, one with its tail fanned", position: "55% 60%" },
  stiltFishermen: { src: "/images/stilt_fishermen.jpg", alt: "Stilt fishermen silhouetted against an orange sunset", position: "50% 55%" },
  galleFort: { src: "/images/galle_fort_street.jpg", alt: "Street of colonial-era buildings in Galle Fort" },
  elephantFamily: { src: "/images/elephant_family.jpg", alt: "Elephant feeding beside two playful calves" },
  elephantsPlaying: { src: "/images/elephants_playing.jpg", alt: "Two elephants greeting each other with their trunks", position: "50% 30%" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const getImage = (key: ImageKey): SiteImage => images[key];
