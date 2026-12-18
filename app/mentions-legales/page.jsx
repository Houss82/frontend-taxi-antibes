import { PageLayout } from "@/components/page-layout";
import Link from "next/link";

export const revalidate = 3600;

export const metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de taxi-antibes.fr : éditeur JO SERVICES 06, SIREN 819018391, siège social à Opio, hébergement et contact.",
  alternates: {
    canonical: "/mentions-legales",
  },
  openGraph: {
    title: "Mentions légales",
    description:
      "Informations légales du site Taxi Antibes Riviera : éditeur, siège social, SIREN et hébergeur.",
    url: "https://www.taxi-antibes.fr/mentions-legales",
    siteName: "Taxi Antibes Riviera",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mentions légales",
    description:
      "Informations légales du site Taxi Antibes Riviera : éditeur, siège social, SIREN et hébergeur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  margin: "1.5rem 0",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
  border: "1px solid #e5e7eb",
  fontWeight: 600,
};

const tdLabel = {
  padding: "12px",
  border: "1px solid #e5e7eb",
  width: "40%",
};

const tdValue = {
  padding: "12px",
  border: "1px solid #e5e7eb",
};

export default function MentionsLegalesPage() {
  return (
    <PageLayout
      title="Mentions légales"
      subtitle="Informations légales relatives à l'éditeur du site et à l'hébergement"
      backgroundImage="/contact.jpg"
    >
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-gray-800 leading-relaxed">
            <p className="mb-10">
              Conformément aux articles 6-III de la loi n° 2004-575 du 21 juin
              2004 pour la confiance dans l&apos;économie numérique et aux
              dispositions du Code de commerce, les présentes mentions
              identifient l&apos;éditeur et l&apos;hébergeur du site{" "}
              <a
                href="https://www.taxi-antibes.fr"
                className="text-cyan-700 underline hover:text-amber-700"
              >
                www.taxi-antibes.fr
              </a>
              .
            </p>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4">
              Éditeur du site
            </h2>
            <table style={tableStyle}>
              <thead>
                <tr style={{ backgroundColor: "#f3f4f6" }}>
                  <th style={thStyle}>Information</th>
                  <th style={thStyle}>Détail</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabel}>
                    <strong>Dénomination sociale</strong>
                  </td>
                  <td style={tdValue}>JO SERVICES 06</td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Nom commercial</strong>
                  </td>
                  <td style={tdValue}>PRESTIGE DRIVER RIVIERA</td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Enseigne du site</strong>
                  </td>
                  <td style={tdValue}>Taxi Antibes Riviera</td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Forme juridique</strong>
                  </td>
                  <td style={tdValue}>SAS (société par actions simplifiée)</td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Capital social</strong>
                  </td>
                  <td style={tdValue}>1 000 €</td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>SIREN</strong>
                  </td>
                  <td style={tdValue}>819 018 391</td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>SIRET du siège</strong>
                  </td>
                  <td style={tdValue}>819 018 391 00022</td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>N° TVA intracommunautaire</strong>
                  </td>
                  <td style={tdValue}>FR80 819 018 391</td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Immatriculation</strong>
                  </td>
                  <td style={tdValue}>
                    Registre National des Entreprises (RNE) — SIREN 819 018 391
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Activité</strong>
                  </td>
                  <td style={tdValue}>
                    Transports de voyageurs par taxis (NAF 49.32Z)
                  </td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Président / directeur de la publication</strong>
                  </td>
                  <td style={tdValue}>Jamel OUNDOUH</td>
                </tr>
              </tbody>
            </table>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4 mt-12">
              Siège social et zone d&apos;exploitation
            </h2>
            <p className="mb-4">
              Le siège social de JO SERVICES 06 est situé à Opio. L&apos;activité
              de taxi est exercée principalement à Antibes, commune de
              stationnement, ainsi que vers les communes desservies indiquées
              sur le site.
            </p>
            <table style={tableStyle}>
              <thead>
                <tr style={{ backgroundColor: "#f3f4f6" }}>
                  <th style={thStyle}>Élément</th>
                  <th style={thStyle}>Adresse</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabel}>
                    <strong>Siège social</strong>
                  </td>
                  <td style={tdValue}>
                    Les Bastides du Golf, 1 Chemin du Saut, 06650 Opio, France
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Zone principale d&apos;exploitation</strong>
                  </td>
                  <td style={tdValue}>
                    Antibes (06600) et communes desservies (Juan-les-Pins,
                    Cannes, Nice, Monaco)
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="text-sm text-gray-600 mb-10">
              Aucune adresse de rue à Antibes n&apos;est publiée ici : seul le
              siège social officiellement enregistré est indiqué.
            </p>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4">
              Contact
            </h2>
            <table style={tableStyle}>
              <thead>
                <tr style={{ backgroundColor: "#f3f4f6" }}>
                  <th style={thStyle}>Moyen</th>
                  <th style={thStyle}>Coordonnée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabel}>
                    <strong>Téléphone</strong>
                  </td>
                  <td style={tdValue}>
                    <a
                      href="tel:+33749777621"
                      className="text-cyan-700 underline hover:text-amber-700"
                    >
                      07 49 77 76 21
                    </a>
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>E-mail</strong>
                  </td>
                  <td style={tdValue}>contact@taxi-antibes.fr</td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Site</strong>
                  </td>
                  <td style={tdValue}>
                    <a
                      href="https://www.taxi-antibes.fr"
                      className="text-cyan-700 underline hover:text-amber-700"
                    >
                      https://www.taxi-antibes.fr
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4 mt-12">
              Hébergement
            </h2>
            <p className="mb-4">
              Le site est hébergé par :
            </p>
            <table style={tableStyle}>
              <thead>
                <tr style={{ backgroundColor: "#f3f4f6" }}>
                  <th style={thStyle}>Information</th>
                  <th style={thStyle}>Détail</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLabel}>
                    <strong>Hébergeur</strong>
                  </td>
                  <td style={tdValue}>Vercel Inc.</td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Adresse</strong>
                  </td>
                  <td style={tdValue}>
                    440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
                  </td>
                </tr>
                <tr>
                  <td style={tdLabel}>
                    <strong>Site</strong>
                  </td>
                  <td style={tdValue}>
                    <a
                      href="https://vercel.com"
                      className="text-cyan-700 underline hover:text-amber-700"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      vercel.com
                    </a>
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <td style={tdLabel}>
                    <strong>Contact</strong>
                  </td>
                  <td style={tdValue}>
                    <a
                      href="https://vercel.com/contact"
                      className="text-cyan-700 underline hover:text-amber-700"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      vercel.com/contact
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4 mt-12">
              Propriété intellectuelle
            </h2>
            <p className="mb-10">
              L&apos;ensemble des contenus du site (textes, visuels, structure,
              éléments graphiques), sauf mention contraire, est la propriété de
              JO SERVICES 06 ou est utilisé avec l&apos;autorisation des ayants
              droit. Toute reproduction, représentation ou diffusion, totale ou
              partielle, sans autorisation préalable, est interdite.
            </p>

            <h2 className="text-2xl md:text-3xl font-light text-cyan-700 mb-4">
              Données personnelles
            </h2>
            <p className="mb-10">
              Pour toute question relative aux données personnelles collectées
              via le site, vous pouvez écrire à{" "}
              <a
                href="mailto:contact@taxi-antibes.fr"
                className="text-cyan-700 underline hover:text-amber-700"
              >
                contact@taxi-antibes.fr
              </a>
              . Une page dédiée à la confidentialité n&apos;est pas encore
              publiée.
            </p>

            <p>
              Retour à l&apos;
              <Link
                href="/"
                className="text-cyan-700 underline hover:text-amber-700 font-semibold"
              >
                accueil Taxi Antibes Riviera
              </Link>
              {" "}ou au{" "}
              <Link
                href="/contact"
                className="text-cyan-700 underline hover:text-amber-700 font-semibold"
              >
                formulaire de contact
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
