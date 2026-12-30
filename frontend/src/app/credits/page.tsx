import { PageHero } from "@/components/common/page-hero";
import { Band } from "@/components/common/blocks";

export const metadata = { title: "Photo credits" };

const credits = [
  ["Ceylon cinnamon", "Simon A. Eugster", "Cinnamomum_verum_spices.jpg", "CC BY-SA 3.0"],
  ["Black pepper", "Dcrjsr", "Pepper_bunches_Piper_nigrum.jpg", "CC BY 3.0"],
  ["Cardamom", "Misterneedlemouse", "Green_Cardamom_Pods.jpg", "CC0"],
  ["Cloves", "Rillke", "Cariophylli_flos_-_Myrtaceae_245049.jpg", "CC BY-SA 3.0"],
  ["Nutmeg", "Sailesh", "Nutmeg_seed.jpg", "CC BY-SA 3.0"],
  ["Mace", "Schlawensko", "Nutmeg_fruit_with_mace.jpg", "CC BY-SA 4.0"],
  ["Colombo at dusk", "Thilina Alagiyawanna", "A_view_of_Colombo's_dramatic_skyline_at_dusk.jpg", "CC0"],
  ["Nalloor Kovil", "Ralph Hashan Edward", "Nalloor_Kovil.jpg", "CC BY-SA 4.0"],
  ["Anuradhapura", "Tharuwick", "Anuradhapura-Ruwanweliseya.jpg", "CC BY-SA 4.0"],
  ["Gal Vihara", "Philip Nalangan", "Gal_Vihara_Polonnaruwa.jpg", "CC BY 4.0"],
  ["Dambulla", "Dudva", "Exterior_of_Dambulla_cave_temple_2.jpg", "CC0"],
  ["Negombo Lagoon", "Deshan Ruhunage", "Boats_Anchored_in_Negambo_Lagoon.jpg", "CC BY-SA 4.0"],
] as const;

const licences = {
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
};

export default function Credits() {
  return <>
    <PageHero title="Photo credits" image="colombo" />
    <Band>
      <ul className="mx-auto max-w-2xl divide-y divide-stone-200">
        {credits.map(([name, author, file, licence]) => (
          <li key={name} className="py-4">
            <a className="font-semibold text-brand-700 underline" href={"https://commons.wikimedia.org/wiki/File:" + file}>{name}</a>
            {" by "}{author} · <a className="underline" href={licences[licence]}>{licence}</a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-sm">Wikimedia Commons photographs are resized and cropped for display under the licences listed above. The spice close-ups illustrate plant identification and include examples photographed outside Sri Lanka.</p>
    </Band>
  </>;
}
