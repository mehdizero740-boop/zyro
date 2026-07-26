import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions",
  description: "Conditions générales de location des scooters électriques ZYRO à Brest.",
};

const SECTIONS = [
  {
    titre: "Éligibilité",
    contenu: [
      "Le conducteur doit être âgé de 18 ans minimum.",
      "Permis B ou BSR (brevet de sécurité routière) en cours de validité, présenté en agence avec une pièce d'identité.",
      "Une carte d'identité et le permis de conduire sont demandés lors de la réservation puis vérifiés au retrait.",
    ],
  },
  {
    titre: "Empreinte bancaire et paiement",
    contenu: [
      "Une empreinte bancaire de 600€ est prise à la remise du scooter. Elle n'est débitée qu'en cas de dommage, de perte ou de vol constaté.",
      "Le montant de la location est réglé intégralement avant le départ, en agence.",
    ],
  },
  {
    titre: "Retrait et restitution",
    contenu: [
      "Le scooter est remis en main propre à l'agence ZYRO, Port de Commerce, 29200 Brest, à l'horaire choisi lors de la réservation.",
      "Un casque et des gants sont fournis et doivent être portés pendant toute la durée de la location.",
      "Le scooter doit être restitué à l'agence à la date et l'heure convenues, avec le niveau de batterie constaté au départ ou supérieur.",
    ],
  },
  {
    titre: "Responsabilité",
    contenu: [
      "Le locataire est responsable du véhicule pendant toute la durée de la location, y compris en cas de vol ou de dégradation.",
      "Une assurance responsabilité civile est incluse. Elle ne couvre pas les dommages résultant d'une conduite sous l'emprise de l'alcool ou de stupéfiants, ni d'une infraction au code de la route.",
    ],
  },
  {
    titre: "Annulation",
    contenu: [
      "Toute réservation peut être annulée gratuitement jusqu'à 24h avant le retrait.",
      "En cas d'annulation tardive ou de non-présentation, la formule reste due.",
    ],
  },
];

export default function ConditionsPage() {
  return (
    <div className="min-h-screen bg-zyro-black px-6 pb-28 pt-40">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
          Conditions générales
        </p>
        <h1 className="font-display text-5xl font-bold text-white">
          Ce qu'il faut savoir avant de rouler.
        </h1>

        <div className="mt-16 space-y-14">
          {SECTIONS.map((section) => (
            <div key={section.titre}>
              <h2 className="font-display text-2xl font-bold text-white">
                {section.titre}
              </h2>
              <ul className="mt-4 space-y-3">
                {section.contenu.map((ligne) => (
                  <li key={ligne} className="text-white/60">
                    {ligne}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
