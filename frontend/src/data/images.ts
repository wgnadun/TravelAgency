export const images = {
  sigiriya: { src: "/images/sigiriya_hero.jpg", alt: "Aerial view of Sigiriya Lion Rock Fortress" },
  elephants: { src: "/images/elephants.jpg", alt: "Herd of wild Asian elephants" },
  train: { src: "/images/ella_train.jpg", alt: "Blue train crossing the Nine Arch Bridge in Ella" },
  beach: { src: "/images/beach.jpg", alt: "Tropical beach with traditional fishing boats" },
  deer: { src: "/images/sambar_deer.jpg", alt: "Sambar deer in the misty highlands" },
} as const;

export type ImageKey = keyof typeof images;
