import { PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CheckCircle2,
  Clock,
  Luggage,
  MapPin,
  Phone,
  Plane,
  Shield,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const revalidate = 3600;

const highlights = [
  {
    icon: Plane,
    title: "Terminaux 1 et 2",
    text: "Dépose et prise en charge devant le terminal indiqué sur votre billet.",
  },
  {
    icon: Clock,
    title: "Suivi de vol",
    text: "L'horaire d'arrivée est adapté si le vol est retardé, dès que le numéro est communiqué.",
  },
  {
    icon: Luggage,
    title: "Bagages",
    text: "Berline, break ou van selon le nombre de valises et de passagers.",
  },
  {
    icon: Shield,
    title: "Service 24h/24",
    text: "Vols tôt le matin ou tard le soir, sur réservation.",
  },
];

const pickupZones = [
  "Antibes centre-ville et Vieil Antibes",
  "Juan-les-Pins",
  "Cap d'Antibes",
  "Gare SNCF d'Antibes",
  "Domicile, hôtel ou entreprise",
  "Port Vauban (page dédiée pour ce départ)",
];

const useCases = [
  "Départ d'Antibes vers un vol au terminal 1 ou 2",
  "Arrivée à Nice et transfert jusqu'à Antibes, Juan-les-Pins ou le Cap",
  "Famille avec plusieurs valises, siège enfant à préciser",
  "Vol tôt le matin ou arrivée tardive, sur réservation",
];

const bookingInfos = [
  "Adresse exacte de départ (ou d'arrivée à Antibes)",
  "Numéro de vol et terminal (1 ou 2)",
  "Heure de décollage ou d'atterrissage",
  "Nombre de passagers et volume de bagages",
  "Siège enfant, van ou autre besoin particulier",
];

const faqItems = [
  {
    q: "Comment réserver un taxi Antibes vers l'aéroport de Nice ?",
    a: (
      <>
        Appelez le{" "}
        <a href="tel:+33749777621" className="underline font-semibold">
          07 49 77 76 21
        </a>{" "}
        ou utilisez la{" "}
        <Link href="/reservation" className="underline font-semibold text-cyan-700">
          réservation en ligne
        </Link>
        . Indiquez le vol, le terminal, le nombre de passagers et les bagages.
      </>
    ),
  },
  {
    q: "Combien de temps faut-il compter ?",
    a: "Comptez environ 20 à 30 minutes selon l'adresse à Antibes et la circulation. Ce n'est pas un délai garanti : une marge avant l'enregistrement est recommandée.",
  },
  {
    q: "Quelle différence avec la page Port Vauban ?",
    a: (
      <>
        Cette page couvre un départ depuis Antibes, Juan-les-Pins ou le Cap. Pour
        un trajet centré sur les pontons et yachts, utilisez{" "}
        <Link
          href="/services/taxi-port-vauban-aeroport-nice"
          className="underline font-semibold text-cyan-700"
        >
          taxi Port Vauban ⇄ aéroport Nice
        </Link>
        .
      </>
    ),
  },
  {
    q: "Le chauffeur suit-il le vol ?",
    a: "Oui, lorsque le numéro de vol est communiqué à la réservation. En cas de retard, l'heure de prise en charge à l'arrivée peut être adaptée.",
  },
  {
    q: "Comment est annoncé le tarif ?",
    a: (
      <>
        Le tarif est annoncé avant le départ, selon l&apos;horaire, le véhicule
        et le point de prise en charge. Les montants figurent aussi sur la{" "}
        <Link href="/tarifs" className="underline font-semibold text-cyan-700">
          page tarifs
        </Link>
        .
      </>
    ),
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.taxi-antibes.fr/services/taxi-aeroport-nice#service",
      name: "Taxi Antibes vers Aéroport Nice",
      serviceType:
        "Transfert en taxi entre Antibes et l'aéroport Nice Côte d'Azur",
      provider: {
        "@id": "https://www.taxi-antibes.fr/#business",
      },
      areaServed: [
        { "@type": "City", name: "Antibes" },
        {
          "@type": "Airport",
          name: "Aéroport Nice Côte d'Azur",
          iataCode: "NCE",
        },
      ],
      url: "https://www.taxi-antibes.fr/services/taxi-aeroport-nice",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://www.taxi-antibes.fr/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.taxi-antibes.fr/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Taxi Aéroport Nice",
          item: "https://www.taxi-antibes.fr/services/taxi-aeroport-nice",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Comment réserver un taxi Antibes vers l'aéroport de Nice ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Appelez le 07 49 77 76 21 ou utilisez la réservation en ligne. Indiquez le vol, le terminal, le nombre de passagers et les bagages.",
          },
        },
        {
          "@type": "Question",
          name: "Combien de temps faut-il compter ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Comptez environ 20 à 30 minutes selon l'adresse à Antibes et la circulation. Ce n'est pas un délai garanti.",
          },
        },
        {
          "@type": "Question",
          name: "Le chauffeur suit-il le vol ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui, lorsque le numéro de vol est communiqué à la réservation. En cas de retard, l'heure de prise en charge à l'arrivée peut être adaptée.",
          },
        },
      ],
    },
  ],
};

export default function TaxiAeroportNicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PageLayout
        title="Taxi Antibes ⇄ Aéroport Nice"
        subtitle="Transfert privé vers les terminaux 1 et 2 — suivi de vol, bagages, 24h/24"
        backgroundImage="/aeroport-nice-depart-t2-2.jpeg"
      >
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700 border border-cyan-100 mb-6">
                  <Plane className="h-4 w-4" />
                  Transfert Antibes · Nice Côte d&apos;Azur
                </p>
                <h2 className="text-3xl md:text-5xl font-bold text-cyan-800 leading-tight mb-6">
                  Réservez votre taxi entre Antibes et l&apos;aéroport de Nice
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-5">
                  Vous partez d&apos;
                  <strong>Antibes</strong>, de{" "}
                  <strong>Juan-les-Pins</strong> ou du{" "}
                  <strong>Cap d&apos;Antibes</strong> pour un vol à Nice Côte
                  d&apos;Azur — ou vous atterrissez et devez rejoindre votre
                  adresse ? Cette page du{" "}
                  <Link
                    href="/"
                    className="text-cyan-700 underline font-semibold hover:text-amber-700"
                  >
                    service de taxi à Antibes
                  </Link>{" "}
                  sert à <strong>organiser la réservation</strong> : terminal,
                  vol, bagages et horaire de prise en charge.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Pour un départ depuis les pontons ou un yacht, utilisez la page{" "}
                  <Link
                    href="/services/taxi-port-vauban-aeroport-nice"
                    className="text-cyan-700 underline font-semibold hover:text-amber-700"
                  >
                    taxi Port Vauban ⇄ aéroport Nice
                  </Link>
                  . Pour les temps de parcours et les accès, voir le{" "}
                  <Link
                    href="/blog/taxi-aeroport-nice-antibes-guide-complet"
                    className="text-cyan-700 underline font-semibold hover:text-amber-700"
                  >
                    guide Aéroport Nice depuis Antibes
                  </Link>
                  .
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 hover:from-amber-500 hover:via-gold-600 hover:to-orange-500 text-white shadow-lg text-base px-8 py-6 gap-2 rounded-xl"
                  >
                    <a
                      href="tel:+33749777621"
                      className="inline-flex items-center justify-center gap-2 leading-none"
                    >
                      <Phone className="h-5 w-5 shrink-0" />
                      <span>Appeler 07 49 77 76 21</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border border-cyan-700 text-cyan-700 hover:bg-cyan-700 hover:text-white text-base px-8 py-6 rounded-xl"
                  >
                    <Link href="/reservation">Réserver en ligne</Link>
                  </Button>
                </div>
              </div>

              <Card className="p-6 rounded-3xl shadow-xl border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-amber-50">
                <div className="relative h-72 rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <Image
                    src="/aeroport-nice-depart-t1.jpeg"
                    alt="Taxi Antibes devant un terminal de l'aéroport Nice Côte d'Azur"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                  />
                </div>
                <ul className="space-y-3 text-gray-700">
                  {useCases.map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item) => (
                <Card
                  key={item.title}
                  className="p-6 rounded-2xl bg-white border-cyan-100 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-700 text-white flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-cyan-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-cyan-800 mb-6">
              Départs depuis Antibes vers Nice Côte d&apos;Azur
            </h2>
            <p className="text-gray-700 text-lg mb-6 max-w-3xl">
              Le chauffeur vient à l&apos;adresse convenue. Distance indicative
              d&apos;environ 20 km ; durée de route souvent de l&apos;ordre de
              20 à 30 minutes selon l&apos;heure et le quartier — ce n&apos;est
              pas un délai garanti.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {pickupZones.map((zone) => (
                <Card
                  key={zone}
                  className="p-5 rounded-2xl bg-white border-cyan-100 flex gap-3 items-start"
                >
                  <MapPin className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                  <span className="text-gray-800 font-medium">{zone}</span>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 rounded-2xl border-cyan-100">
                <Plane className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  Terminaux 1 et 2
                </h3>
                <p className="text-gray-700">
                  Précisez le terminal 1 ou le terminal 2 indiqué sur le
                  billet. La dépose se fait devant l&apos;accès correspondant,
                  aller comme retour.
                </p>
              </Card>
              <Card className="p-6 rounded-2xl border-cyan-100">
                <Luggage className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  Passagers et bagages
                </h3>
                <p className="text-gray-700">
                  Berline ou break pour 1 à 3 passagers ; van si le volume de
                  bagages ou le groupe l&apos;exige. Indiquez un siège enfant si
                  besoin.
                </p>
              </Card>
              <Card className="p-6 rounded-2xl border-cyan-100">
                <Shield className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  Devis clair
                </h3>
                <p className="text-gray-700">
                  Prix annoncé avant le départ selon horaire, véhicule, bagages
                  et point exact de prise en charge. Paiement possible par
                  carte bancaire, espèces ou virement.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-cyan-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <h2 className="text-3xl font-bold text-cyan-800 mb-6">
                  Informations à fournir pour réserver
                </h2>
                <ul className="space-y-3">
                  {bookingInfos.map((item) => (
                    <li key={item} className="flex gap-3 text-gray-800">
                      <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-cyan-800 mb-6">
                  Comment se passe la prise en charge ?
                </h2>
                <div className="space-y-4">
                  <Card className="p-6 rounded-2xl bg-white border-cyan-100">
                    <h3 className="font-bold text-lg text-cyan-800 mb-2">
                      1. Départ vers l&apos;aéroport
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      L&apos;heure de passage est calée sur l&apos;enregistrement
                      et le terminal, avec une marge pour la circulation sur
                      l&apos;A8.
                    </p>
                  </Card>
                  <Card className="p-6 rounded-2xl bg-white border-cyan-100">
                    <h3 className="font-bold text-lg text-cyan-800 mb-2">
                      2. Arrivée à Nice
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      Avec le numéro de vol, le chauffeur ajuste l&apos;attente
                      en cas de retard. À l&apos;arrivée, il vous attend avec
                      un panneau nominatif, puis vous conduit à l&apos;adresse
                      indiquée à Antibes.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-3xl font-bold text-cyan-800 mb-8 text-center">
              Questions fréquentes
            </h2>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <details
                  key={item.q}
                  className="group bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden"
                >
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-lg font-semibold text-cyan-700">
                    {item.q}
                    <span className="text-cyan-500 group-open:rotate-180">
                      ⌄
                    </span>
                  </summary>
                  <div className="px-5 pb-5 bg-gray-50 text-gray-700 leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-2xl font-bold text-cyan-800 mb-4">
              Pages utiles
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li>
                <Link href="/" className="text-cyan-700 underline">
                  Accueil Taxi Antibes
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="text-cyan-700 underline">
                  Réservation en ligne
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="text-cyan-700 underline">
                  Tarifs taxi Antibes
                </Link>
              </li>
              <li>
                <Link
                  href="/services/taxi-port-vauban-aeroport-nice"
                  className="text-cyan-700 underline"
                >
                  Taxi Port Vauban ⇄ aéroport Nice
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/taxi-aeroport-nice-antibes-guide-complet"
                  className="text-cyan-700 underline"
                >
                  Guide transfert Aéroport Nice
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/taxi-aeroport-nice-antibes-avec-enfants"
                  className="text-cyan-700 underline"
                >
                  Aéroport Nice avec enfants
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-cyan-950 text-white">
          <div className="container mx-auto px-6 max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Besoin d&apos;un transfert Antibes ⇄ Aéroport Nice ?
            </h2>
            <p className="text-white/80 text-lg max-w-3xl mx-auto mb-8">
              Appelez-nous avec votre terminal, l&apos;heure de vol, le nombre
              de passagers et les bagages. Nous confirmons le véhicule et
              l&apos;horaire conseillé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-amber-400 via-gold-500 to-orange-400 hover:from-amber-500 hover:via-gold-600 hover:to-orange-500 text-white shadow-lg text-base px-8 py-6 rounded-xl"
              >
                <a
                  href="tel:+33749777621"
                  className="inline-flex items-center justify-center gap-2 leading-none"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>Appeler maintenant</span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white bg-white text-cyan-950 hover:bg-amber-400 hover:border-amber-400 hover:text-white text-base px-8 py-6 rounded-xl shadow-lg"
              >
                <Link href="/reservation">Réserver en ligne</Link>
              </Button>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
