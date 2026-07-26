import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacte l'agence ZYRO au Port de Commerce à Brest.",
};

export default function ContactPage() {
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="min-h-screen bg-zyro-black px-6 pb-28 pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
          Contact
        </p>
        <h1 className="font-display text-5xl font-bold text-white sm:text-6xl">
          Passe nous voir à l'agence.
        </h1>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-zyro-yellow" />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Agence ZYRO
                </p>
                <p className="text-white/60">Port de Commerce, 29200 Brest</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-6 w-6 shrink-0 text-zyro-yellow" />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Téléphone
                </p>
                <p className="text-white/60">02 98 00 00 00</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-6 w-6 shrink-0 text-zyro-yellow" />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Email
                </p>
                <p className="text-white/60">contact@zyro-brest.fr</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="mt-1 h-6 w-6 shrink-0 text-zyro-yellow" />
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Horaires
                </p>
                <p className="text-white/60">Lundi - Samedi, 9h - 19h</p>
              </div>
            </div>
          </div>

          <div className="aspect-video overflow-hidden rounded-2xl border border-zyro-line">
            {mapsKey ? (
              <iframe
                title="Carte de l'agence ZYRO"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=Port+de+Commerce,Brest,France`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-zyro-gray text-sm text-white/40">
                Ajoute NEXT_PUBLIC_GOOGLE_MAPS_API_KEY dans .env pour afficher la carte
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
