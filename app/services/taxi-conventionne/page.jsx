import { PageLayout } from "@/components/page-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CheckCircle2,
  Clock,
  FileText,
  Luggage,
  MapPin,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const revalidate = 3600;

const pickupZones = [
  "Antibes centre-ville et Vieil Antibes",
  "Juan-les-Pins",
  "Cap d'Antibes",
  "La Fontonne et Les Semboules",
  "Gare SNCF d'Antibes",
  "Domicile, EHPAD ou résidence",
];

const bookingInfos = [
  "Adresse exacte de départ",
  "Établissement, service et heure de convocation",
  "Nombre de passagers et besoin d'accompagnant",
  "Prescription médicale de transport (PMT) si disponible",
  "Carte Vitale (et mutuelle le cas échéant)",
  "Retour le même jour, horaire fixe ou à confirmer",
];

const establishments = [
  {
    name: "Centre Hospitalier d'Antibes",
    detail: "Urgences et consultations — Antibes",
  },
  {
    name: "Polyclinique Oxford",
    detail: "Chirurgie et consultations — Antibes",
  },
  {
    name: "CHU Pasteur 2",
    detail: "Nice Est — page de réservation dédiée",
    href: "/services/taxi-conventionne-pasteur-nice",
  },
  {
    name: "CHU Archet",
    detail: "Nice Ouest — spécialités médicales",
    href: "/blog/taxi-conventionne-antibes-chu-archet-nice",
  },
  {
    name: "Centre Antoine Lacassagne",
    detail: "Oncologie — Nice",
    href: "/blog/taxi-conventionne-antibes-centre-lacassagne-nice",
  },
  {
    name: "Hôpital Lenval",
    detail: "Pédiatrie — Nice",
    href: "/blog/taxi-conventionne-antibes-hopital-lenval-nice",
  },
];

const faqItems = [
  {
    q: "Comment réserver un taxi conventionné à Antibes ?",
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
        . Indiquez le départ, l&apos;établissement, l&apos;heure de convocation
        et si un retour est à prévoir.
      </>
    ),
  },
  {
    q: "Quels documents faut-il le jour du trajet ?",
    a: "La prescription médicale de transport (sauf urgence), la carte Vitale et, le cas échéant, un justificatif de mutuelle. C'est le médecin qui établit la prescription et choisit le mode de transport.",
  },
  {
    q: "La prise en charge par l'Assurance Maladie est-elle automatique ?",
    a: (
      <>
        Non. Selon{" "}
        <a
          href="https://www.ameli.fr/alpes-maritimes/assure/remboursements/rembourse/frais-transport"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-cyan-700"
        >
          l&apos;Assurance Maladie
        </a>
        , le remboursement suppose une prescription (ou une convocation) et
        dépend de votre situation. Les frais en taxi conventionné sont en
        règle générale remboursés à 55 % sur la base des tarifs
        conventionnels, ou à 100 % dans certains cas prévus par la caisse.
      </>
    ),
  },
  {
    q: "Quelle différence avec la page Antibes → Pasteur ?",
    a: (
      <>
        Cette page décrit le cadre du taxi conventionné (prescription,
        documents, établissements). Pour organiser concrètement un trajet vers
        Pasteur, utilisez{" "}
        <Link
          href="/services/taxi-conventionne-pasteur-nice"
          className="underline font-semibold text-cyan-700"
        >
          taxi Antibes → Hôpital Pasteur
        </Link>
        .
      </>
    ),
  },
  {
    q: "Peut-on prévoir un aller-retour le même jour ?",
    a: "Oui. Signalez dès la réservation si l'horaire de retour est fixe ou s'il dépend de la fin du rendez-vous : l'organisation du retour est alors adaptée.",
  },
  {
    q: "Le taxi conventionné est-il une ambulance ?",
    a: "Non. Le taxi conventionné est un transport assis prescrit par le médecin. Si une position allongée ou une surveillance est nécessaire, le médecin prescrit le mode adapté (par exemple une ambulance).",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.taxi-antibes.fr/services/taxi-conventionne#service",
      name: "Taxi Conventionné CPAM Antibes",
      serviceType: "Transport médical conventionné CPAM",
      provider: {
        "@id": "https://www.taxi-antibes.fr/#business",
      },
      areaServed: [
        { "@type": "City", name: "Antibes" },
        { "@type": "City", name: "Nice" },
        { "@type": "City", name: "Cannes" },
      ],
      url: "https://www.taxi-antibes.fr/services/taxi-conventionne",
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
          name: "Taxi conventionné CPAM",
          item: "https://www.taxi-antibes.fr/services/taxi-conventionne",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Comment réserver un taxi conventionné à Antibes ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Appelez le 07 49 77 76 21 ou utilisez la réservation en ligne. Indiquez le départ, l'établissement, l'heure de convocation et si un retour est à prévoir.",
          },
        },
        {
          "@type": "Question",
          name: "La prise en charge par l'Assurance Maladie est-elle automatique ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non. Le remboursement suppose une prescription ou une convocation et dépend de votre situation. Les frais en taxi conventionné sont en règle générale remboursés à 55 % sur la base des tarifs conventionnels, ou à 100 % dans certains cas.",
          },
        },
        {
          "@type": "Question",
          name: "Peut-on prévoir un aller-retour le même jour ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. Signalez dès la réservation si l'horaire de retour est fixe ou s'il dépend de la fin du rendez-vous.",
          },
        },
      ],
    },
  ],
};

export default function TaxiConventionnePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PageLayout
        title="Taxi conventionné CPAM Antibes"
        subtitle="Transport médical prescrit — réservation 24h/24, documents et établissements desservis"
        backgroundImage="/taxi-conventionne-cpam.jpeg"
      >
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700 border border-cyan-100 mb-6">
                  <Stethoscope className="h-4 w-4" />
                  Transport médical · prescription
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-cyan-800 mb-5">
                  Réserver un taxi conventionné depuis Antibes
                </h2>

                <div className="prose prose-lg max-w-none text-gray-700 mb-6">
                  <p>
                    Vous avez une{" "}
                    <strong>prescription médicale de transport</strong> pour une
                    consultation, un examen, une hospitalisation ou des soins
                    réguliers ? Cette page de{" "}
                    <Link
                      href="/"
                      className="text-cyan-700 underline font-semibold"
                    >
                      Taxi Antibes Riviera
                    </Link>{" "}
                    sert à <strong>organiser la réservation</strong> depuis
                    Antibes ou Juan-les-Pins : documents, établissement et
                    aller-retour.
                  </p>
                  <p>
                    Un taxi conventionné est un taxi ayant signé une convention
                    avec l&apos;Assurance Maladie. Le médecin choisit le mode de
                    transport adapté (transport assis, VSL ou ambulance). Pour
                    un trajet vers Pasteur, utilisez la page{" "}
                    <Link
                      href="/services/taxi-conventionne-pasteur-nice"
                      className="text-cyan-700 underline font-semibold"
                    >
                      taxi Antibes → Hôpital Pasteur
                    </Link>
                    .
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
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
                      <span>07 49 77 76 21</span>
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

                <p className="text-sm text-gray-600 border-l-4 border-cyan-500 pl-4 py-3 bg-cyan-50/60 rounded-r">
                  La prise en charge n&apos;est pas automatique : elle dépend de
                  la prescription et des règles de{" "}
                  <a
                    href="https://www.ameli.fr/alpes-maritimes/assure/remboursements/rembourse/frais-transport"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-700 underline font-semibold"
                  >
                    l&apos;Assurance Maladie
                  </a>
                  . Sauf urgence, la prescription est établie avant le trajet.
                </p>
              </div>

              <Card className="p-6 rounded-3xl shadow-xl border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-amber-50">
                <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <Image
                    src="/classe-v-pasteur-nice.jpeg"
                    alt="Véhicule de taxi conventionné pour un transfert médical depuis Antibes"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                  />
                </div>
                <h3 className="text-lg font-bold text-cyan-800 mb-3">
                  Cadre du transport
                </h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>
                    <strong>Mode :</strong> transport assis prescrit (taxi
                    conventionné)
                  </li>
                  <li>
                    <strong>Documents :</strong> PMT, carte Vitale
                  </li>
                  <li>
                    <strong>Départ :</strong> Antibes, Juan-les-Pins, Cap
                    d&apos;Antibes
                  </li>
                  <li>
                    <strong>Logo :</strong> « Taxi conventionné » sur la vitre
                    arrière droite
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl font-bold text-cyan-800 mb-8">
              Zones de départ desservies
            </h2>
            <p className="text-gray-700 text-lg mb-6 max-w-3xl">
              Prise en charge à domicile, en résidence ou à un lieu convenu sur
              Antibes et le secteur :
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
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
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl font-bold text-cyan-800 mb-8">
              Comment se passe la prise en charge ?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 rounded-2xl border-cyan-100">
                <FileText className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  1. Prescription
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Le médecin prescrit le transport et le mode adapté. Un accord
                  préalable de la caisse peut être nécessaire (longue distance,
                  certains transports en série).
                </p>
              </Card>
              <Card className="p-6 rounded-2xl border-cyan-100">
                <Clock className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  2. Horaire de convocation
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Nous partons de l&apos;heure indiquée sur le courrier, avec
                  une marge pour la circulation et l&apos;accès à
                  l&apos;établissement.
                </p>
              </Card>
              <Card className="p-6 rounded-2xl border-cyan-100">
                <Users className="h-8 w-8 text-cyan-700 mb-3" />
                <h3 className="font-bold text-xl text-cyan-800 mb-2">
                  3. Aller-retour
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Signalez un accompagnant et un retour le jour même. Si
                  l&apos;horaire de fin n&apos;est pas connu, nous l&apos;adaptons
                  après le rendez-vous.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-cyan-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-3xl font-bold text-cyan-800 mb-4">
              Établissements médicaux desservis
            </h2>
            <p className="text-gray-700 text-lg mb-8 max-w-3xl">
              Consultations, examens, hospitalisations, dialyse ou séances de
              soins, selon la prescription. Pour le détail des parcours Nice,
              voir le{" "}
              <Link
                href="/blog/taxi-conventionne-antibes-hopitaux-nice"
                className="text-cyan-700 underline font-semibold"
              >
                guide des hôpitaux de Nice
              </Link>
              .
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {establishments.map((item) => (
                <Card
                  key={item.name}
                  className="p-5 rounded-2xl bg-white border-cyan-100"
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="font-semibold text-cyan-800 underline hover:text-amber-700"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <p className="font-semibold text-cyan-800">{item.name}</p>
                  )}
                  <p className="text-gray-600 text-sm mt-1">{item.detail}</p>
                </Card>
              ))}
            </div>
            <p className="text-gray-600 mt-6 text-sm">
              Également : Centre Hospitalier de Cannes, cliniques de Mougins,
              cabinets et centres d&apos;examens indiqués sur la prescription.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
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
                <p className="text-gray-700 mt-6 leading-relaxed">
                  Pour le détail des conditions de prise en charge et des
                  démarches, vous pouvez aussi consulter notre site spécialisé
                  de{" "}
                  <a
                    href="https://www.taxi-conventionne-antibes.fr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-700 underline font-semibold hover:text-amber-700"
                  >
                    taxi conventionné à Antibes
                  </a>
                  .
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-cyan-800 mb-6">
                  Véhicules, passagers et documents
                </h2>
                <Card className="p-6 rounded-2xl bg-white border-cyan-100 mb-4">
                  <Luggage className="h-7 w-7 text-cyan-700 mb-3" />
                  <h3 className="font-bold text-lg text-cyan-800 mb-2">
                    Confort et espace
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Berline ou break pour 1 à 3 passagers ; van pour un groupe
                    ou du matériel. Précisez un fauteuil roulant pliant.
                  </p>
                </Card>
                <Card className="p-6 rounded-2xl bg-white border-cyan-100">
                  <FileText className="h-7 w-7 text-cyan-700 mb-3" />
                  <h3 className="font-bold text-lg text-cyan-800 mb-2">
                    Tiers payant et transport partagé
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Le tiers payant et le remboursement dépendent de la
                    prescription et, pour certains soins répétés, de
                    l&apos;acceptation d&apos;un transport partagé lorsqu&apos;il
                    est proposé. Les règles figurent sur{" "}
                    <a
                      href="https://www.ameli.fr/alpes-maritimes/assure/remboursements/rembourse/frais-transport"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-700 underline font-semibold"
                    >
                      ameli.fr
                    </a>
                    .
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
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

        <section className="py-12 bg-white">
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
                  href="/services/taxi-conventionne-pasteur-nice"
                  className="text-cyan-700 underline"
                >
                  Taxi Antibes → Hôpital Pasteur
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/taxi-conventionne-antibes-hopitaux-nice"
                  className="text-cyan-700 underline"
                >
                  Guide hôpitaux de Nice
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vsl-taxi-medical-antibes-hopital-pasteur-nice"
                  className="text-cyan-700 underline"
                >
                  Guide trajet Pasteur
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/hopitaux-centres-medicaux-nice-guide-complet"
                  className="text-cyan-700 underline"
                >
                  Hôpitaux et centres médicaux de Nice
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-cyan-950 text-white">
          <div className="container mx-auto px-6 max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Réserver un taxi conventionné à Antibes
            </h2>
            <p className="text-white/80 text-lg max-w-3xl mx-auto mb-8">
              Indiquez l&apos;adresse de départ, l&apos;établissement, l&apos;heure
              de convocation et si un retour est nécessaire. Nous confirmons la
              prise en charge.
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
