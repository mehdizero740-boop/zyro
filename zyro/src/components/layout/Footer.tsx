import Link from "next/link";
import { Zap, Instagram, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zyro-line bg-zyro-black px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-2xl font-bold">
            ZYRO
            <Zap className="h-5 w-5 fill-zyro-yellow text-zyro-yellow" />
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/50">
            Ride Different. Location de scooters électriques premium à Brest.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-wider text-zyro-yellow">
            Navigation
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li><Link href="/" className="hover:text-white">Accueil</Link></li>
            <li><Link href="/tarifs" className="hover:text-white">Tarifs</Link></li>
            <li><Link href="/reservation" className="hover:text-white">Réservation</Link></li>
            <li><Link href="/conditions" className="hover:text-white">Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-wider text-zyro-yellow">
            Agence
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              Port de Commerce, 29200 Brest
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              02 98 00 00 00
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              contact@zyro-brest.fr
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm uppercase tracking-wider text-zyro-yellow">
            Suis-nous
          </h4>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white"
          >
            <Instagram className="h-4 w-4" /> @zyro.brest
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-zyro-line pt-8 text-xs text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} ZYRO. Tous droits réservés.</p>
        <div className="flex gap-6">
          <Link href="/conditions" className="hover:text-white">Mentions légales</Link>
          <Link href="/admin" className="hover:text-white">Administration</Link>
        </div>
      </div>
    </footer>
  );
}
