import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Outfit } from "next/font/google";
import Link from "next/link";

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export function Footer() {
  return (
    <footer id="contact" className="bg-black text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link href="/">
              <h3
                className={`text-2xl font-light mb-4 tracking-wider ${outfit.className} hover:opacity-80 transition-opacity cursor-pointer`}
              >
                TAXI{" "}
                <span className="font-semibold bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 bg-clip-text text-transparent">
                  ANTIBES
                </span>{" "}
                <span className="text-lg font-light text-white/70">Riviera</span>
              </h3>
            </Link>
            <p className="text-white/80 font-light leading-relaxed mb-3">
              Votre service de transport premium sur la Côte d'Azur
            </p>
            <p className="text-white/60 text-xs font-light">
              JO Services 06 – SIREN : 819018391
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 bg-clip-text text-transparent">
              Services
            </h4>
            <ul className="space-y-2 text-white/80 font-light">
              <li>
                <Link
                  href="/services/taxi-aeroport-nice"
                  className="hover:text-white transition-colors"
                >
                  Taxi aéroport Nice
                </Link>
              </li>
              <li>
                <Link
                  href="/services/taxi-conventionne"
                  className="hover:text-white transition-colors"
                >
                  Taxi conventionné CPAM
                </Link>
              </li>
              <li>
                <Link
                  href="/services/taxi-conventionne-pasteur-nice"
                  className="hover:text-white transition-colors"
                >
                  Taxi Antibes → Pasteur
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Tous les services
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-white transition-colors">
                  Réservation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 bg-clip-text text-transparent">
              Zones desservies
            </h4>
            <ul className="space-y-2 text-white/80 font-light">
              <li>Antibes</li>
              <li>
                <Link href="/secteurs/juan-les-pins" className="hover:text-white transition-colors">
                  Juan-les-Pins
                </Link>
              </li>
              <li>
                <Link href="/secteurs/nice" className="hover:text-white transition-colors">
                  Nice
                </Link>
              </li>
              <li>
                <Link href="/secteurs/cannes" className="hover:text-white transition-colors">
                  Cannes
                </Link>
              </li>
              <li>
                <Link href="/secteurs/monaco" className="hover:text-white transition-colors">
                  Monaco
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 bg-clip-text text-transparent">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/80 font-light">
                <Phone className="h-4 w-4 text-orange-300" />
                <a
                  href="tel:+33749777621"
                  className="hover:text-white transition-colors"
                >
                  +33 7 49 77 76 21
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/80 font-light">
                <Phone className="h-4 w-4 text-orange-300" />
                <Link
                  href="/taxi-antibes-numero"
                  className="hover:text-white transition-colors underline"
                  title="Numéro de taxi à Antibes"
                >
                  Numéro taxi Antibes
                </Link>
              </li>
              <li className="flex items-center gap-2 text-white/80 font-light">
                <Mail className="h-4 w-4 text-orange-300" />
                <span>contact@taxi-antibes.fr</span>
              </li>
              <li className="flex items-center gap-2 text-white/80 font-light">
                <MapPin className="h-4 w-4 text-orange-300" />
                <span>Antibes, 06600</span>
              </li>
              <li className="flex items-center gap-2 text-white/80 font-light">
                <ExternalLink className="h-4 w-4 text-orange-300" />
                <a
                  href="https://maps.app.goo.gl/gAA4M31jtVcsY3Km9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline"
                  title="Voir notre fiche Google My Business"
                >
                  Notre fiche Google
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/80 font-light">
                <ExternalLink className="h-4 w-4 text-orange-300" />
                <a
                  href="https://hoodspot.fr/taxi/taxi-antibes-81901839100022/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline"
                  title="Taxi Antibes sur Hoodspot"
                >
                  Taxi Antibes sur Hoodspot
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold-600/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/60 text-sm font-light">
            <p>© 2025 Taxi Antibes Riviera. Tous droits réservés.</p>
            <p className="mt-2 text-xs">
              JO Services 06 – SIREN : 819018391
            </p>
          </div>
          <div className="flex gap-6 text-sm text-white/60 font-light">
            <Link href="/mentions-legales" className="hover:text-gold-600 transition-colors">
              Mentions légales
            </Link>
            <a href="#" className="hover:text-gold-600 transition-colors">
              Confidentialité
            </a>
            <a href="#" className="hover:text-gold-600 transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
