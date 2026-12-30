export interface SiteImage {
  src: string;
  alt: string;
  /** CSS object-position, used when the photo is cropped. */
  position?: string;
}

export const images = {
  quills: { src: "/images/quills.jpg", alt: "Ceylon cinnamon bark and ground cinnamon" },
  colombo: { src: "/images/colombo.jpg", alt: "Colombo skyline at dusk" },
  jaffna: { src: "/images/jaffna.jpg", alt: "Nallur temple in Jaffna" },
  anuradhapura: { src: "/images/anuradhapura.jpg", alt: "Ruwanwelisaya stupa in Anuradhapura" },
  polonnaruwa: { src: "/images/polonnaruwa.jpg", alt: "Gal Vihara at Polonnaruwa" },
  dambulla: { src: "/images/dambulla.jpg", alt: "Entrance to the Dambulla cave temples" },
  negombo: { src: "/images/negombo.jpg", alt: "Fishing boats on the Negombo lagoon" },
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
  frescoes: { src: "/images/sigiriya_frescoes.jpg", alt: "Painting of two women with flowers on the rock at Sigiriya", position: "50% 35%" },
  riceSpread: { src: "/images/rice_and_curry_spread.jpg", alt: "Clay pots of rice and curries on banana leaves" },
  riceAndCurry: { src: "/images/rice_and_curry_table.jpg", alt: "Yellow rice surrounded by curries in clay bowls" },
  spices: { src: "/images/spices.jpg", alt: "Cinnamon, nutmeg, mace, pepper and cardamom on green leaves" },
  divers: { src: "/images/scuba_divers.jpg", alt: "Two scuba divers silhouetted against sunlight under water", position: "50% 40%" },
  reef: { src: "/images/reef_snorkeller.jpg", alt: "Freediver photographing a coral reef", position: "40% 45%" },
  aerialBay: { src: "/images/aerial_bay.jpg", alt: "Aerial view of a turquoise bay ringed by palm forest" },
  surferSunset: { src: "/images/surfer_sunset.jpg", alt: "Surfer walking along a beach at sunset", position: "42% 55%" },
  surfAerial: { src: "/images/surfer_aerial.jpg", alt: "Surfer on a yellow board seen from above", position: "35% 55%" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const getImage = (key: ImageKey): SiteImage => images[key];
