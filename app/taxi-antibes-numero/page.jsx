"use client";

import { PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Phone } from "lucide-react";
import { Outfit } from "next/font/google";
import Link from "next/link";

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export default function TaxiAntibesNumeroPage() {
  return (
    <PageLayout
      title="Appelez votre taxi à Antibes au 07 49 77 76 21"
      subtitle="Ligne directe, 24h/24 — indiquez départ, arrivée et horaire"
      backgroundImage="/tax-antibes-numero.jpeg"
    >
      <section className="py-16 md:py-20 bg-gradient-to-r from-cyan-600 via-cyan-700 to-cyan-600 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl mb-4 font-light">
              Numéro de taxi à Antibes
            </p>
            <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <a
                href="tel:+33749777621"
                className="text-amber-400 hover:text-amber-500 transition-colors duration-200 inline-block"
              >
                07 49 77 76 21
              </a>
            </div>
            <p className="text-lg text-white/90 mb-8">
              Réponse directe, y compris la nuit, les week-ends et les jours
              fériés.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 hover:from-amber-500 hover:via-gold-600 hover:to-orange-500 text-white shadow-xl text-xl px-10 py-7 gap-3 rounded-xl"
            >
              <a
                href="tel:+33749777621"
                className="flex items-center gap-3 justify-center"
              >
                <Phone className="h-6 w-6" />
                Appeler maintenant
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`text-3xl md:text-4xl font-light mb-6 text-cyan-700 ${outfit.className}`}
            >
              Contactez directement votre chauffeur
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Un appel au{" "}
              <a
                href="tel:+33749777621"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                07 49 77 76 21
              </a>{" "}
              suffit pour une course immédiate ou une réservation à l&apos;avance.
              La ligne dessert Antibes, Juan-les-Pins et les communes habituelles
              de la Côte d&apos;Azur.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Pour une vue d&apos;ensemble du service, voir le{" "}
              <Link
                href="/"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                service de taxi à Antibes
              </Link>
              . Pour un transfert aéroport déjà planifié, préférez la{" "}
              <Link
                href="/services/taxi-aeroport-nice"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                page aéroport Nice
              </Link>{" "}
              ou le{" "}
              <Link
                href="/reservation"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                formulaire de réservation
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`text-3xl md:text-4xl font-light mb-8 text-cyan-700 ${outfit.className}`}
            >
              Les informations à préparer avant votre appel
            </h2>
            <ul className="space-y-3 text-lg text-gray-700 list-disc pl-6">
              <li>
                Adresse de prise en charge et destination (bâtiment, gare,
                terminal si besoin)
              </li>
              <li>
                Date et heure — heure de convocation pour un RDV, pas seulement
                l&apos;heure de début
              </li>
              <li>Nombre de passagers et volume de bagages</li>
              <li>Siège enfant, accès PMR ou autre besoin particulier</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`text-3xl md:text-4xl font-light mb-6 text-cyan-700 ${outfit.className}`}
            >
              Quand réserver votre course ?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              L&apos;appel convient surtout à une course dans l&apos;heure, un
              changement de dernière minute, ou pour préciser un horaire (train,
              avion, rendez-vous médical).
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Pour un trajet structuré (aéroport, aller-retour, plusieurs
              adresses), le{" "}
              <Link
                href="/reservation"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                formulaire
              </Link>{" "}
              évite les oublis. Les montants figurent sur la{" "}
              <Link
                href="/tarifs"
                className="font-semibold text-cyan-700 underline hover:text-amber-700"
              >
                page tarifs
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2
              className={`text-3xl md:text-4xl font-light mb-8 text-center text-cyan-700 ${outfit.className}`}
            >
              Questions fréquentes sur la réservation par téléphone
            </h2>
            <div className="space-y-6">
              <Card className="p-6 bg-white border-cyan-100 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-cyan-700">
                  Quel est le numéro de taxi à Antibes ?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Le 07 49 77 76 21, joignable 24h/24.
                </p>
              </Card>
              <Card className="p-6 bg-white border-cyan-100 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-cyan-700">
                  Peut-on appeler la nuit ou le week-end ?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Oui, y compris les jours fériés.
                </p>
              </Card>
              <Card className="p-6 bg-white border-cyan-100 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-cyan-700">
                  Comment appeler depuis l&apos;étranger ?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  +33 7 49 77 76 21 (sans le 0 du 07).
                </p>
              </Card>
              <Card className="p-6 bg-white border-cyan-100 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold mb-3 text-cyan-700">
                  Faut-il passer par le formulaire ?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Non pour une course immédiate. Pour un transfert préparé, le
                  formulaire ou la page du trajet concerné restent plus
                  pratiques.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="p-8 bg-white border-cyan-100 rounded-2xl shadow-xl">
              <h2
                className={`text-2xl md:text-3xl font-light mb-4 text-cyan-700 ${outfit.className}`}
              >
                Autre moyen de contact
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                E-mail et formulaire : page contact.
              </p>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-cyan-600 text-cyan-700 hover:bg-cyan-600 hover:text-white text-lg px-8 py-6 gap-2 rounded-xl"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Voir le contact
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xl text-white/90 mb-8">Ligne directe — 24h/24</p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 hover:from-amber-500 hover:via-gold-600 hover:to-orange-500 text-white shadow-lg text-xl px-10 py-7 gap-3 rounded-xl"
          >
            <a href="tel:+33749777621" className="flex items-center gap-3">
              <Phone className="h-6 w-6" />
              Appeler le 07 49 77 76 21
            </a>
          </Button>
        </div>
      </section>
    </PageLayout>
  );
}
