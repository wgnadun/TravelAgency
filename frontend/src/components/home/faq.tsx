import { Plus } from "lucide-react";
import { Band, Heading } from "@/components/common/blocks";

const questions = [
  ["Can we visit a spice garden?", "Yes. Matale fits naturally between Kandy and Dambulla. For cinnamon, ask for a grower visit near Galle. Harvest demonstrations depend on the season."],
  ["What should I check in a quote?", "Look for room types, meal plans, transport, entrance tickets, taxes, optional activities and the terms for changes. We can adjust the route before you confirm."],
  ["What happens if a train is full?", "Seats are subject to availability. We can discuss another departure, a shorter section or a scenic drive with your chauffeur-guide."],
  ["Can I change a package?", "Yes. The packages are starting points. We adjust the route, pace and stays around you."],
  ["How much does a trip cost?", "It depends on your dates, group size, hotels and activities, so we prepare a written quotation for each trip."],
  ["Does sending an enquiry book my trip?", "No. A booking is made only when we confirm it in writing."],
  ["Will I have my own driver?", "Our journeys are private, with a chauffeur-guide. Vehicle options are listed on the Our Transport page."],
  ["When should I visit?", "It depends where you want to go. See the season planner on our Destinations page, or tell us your month and we will suggest a route."],
];

export function Faq() {
  return (
    <Band className="bg-sand">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <Heading eyebrow="Good to know" title="Questions travellers ask" />
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-brand-950 [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden className="h-5 w-5 shrink-0 text-brand-500 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Band>
  );
}
