import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import Link from "next/link"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function MentionsLegalesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-4xl mx-auto prose prose-lg">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Mentions Légales
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Veuillez trouver ci-dessous les informations légales concernant notre site.
            </p>

            <h2>1. Informations Générales</h2>
            <p><strong>Nom de l'entreprise :</strong> Millot Déménagement</p>
            <p><strong>Forme juridique :</strong> [À compléter]</p>
            <p><strong>Adresse du siège social :</strong> 5 Avenue du Docteur Fontant, 83000 Toulon</p>
            <p><strong>Numéro de téléphone :</strong> 04 94 89 42 72</p>
            <p><strong>Adresse e-mail :</strong> contact@demenagementsmillot.fr</p>
            <p><strong>Numéro d'immatriculation (RCS/SIRET) :</strong> [À compléter]</p>
            <p><strong>Capital social :</strong> [À compléter]</p>
            <p><strong>Numéro de TVA intracommunautaire :</strong> [À compléter]</p>

            <h2>2. Directeur de la publication</h2>
            <p><strong>Nom :</strong> [À compléter]</p>
            <p><strong>Fonction :</strong> [À compléter]</p>

            <h2>3. Hébergement du site</h2>
            <p><strong>Nom de l'hébergeur :</strong> [À compléter, ex: Vercel]</p>
            <p><strong>Adresse de l'hébergeur :</strong> [À compléter]</p>
            <p><strong>Numéro de téléphone de l'hébergeur :</strong> [À compléter]</p>

            <h2>4. Propriété intellectuelle</h2>
            <p>L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques. La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication.</p>

            <h2>5. Données personnelles</h2>
            <p>Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données personnelles vous concernant. Pour exercer ces droits, veuillez nous contacter à contact@demenagementsmillot.fr.</p>
            <p>Pour plus de détails sur notre politique de confidentialité, veuillez consulter notre page <Link href="/legal/rgpd" className="text-primary-500 hover:underline">Politique de Confidentialité (RGPD)</Link>.</p>

            <h2>6. Cookies</h2>
            <p>Ce site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. En naviguant sur ce site, vous consentez à l'utilisation de ces cookies. Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.</p>

            <h2>7. Limitation de responsabilité</h2>
            <p>Millot Déménagement s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site, dont elle se réserve le droit de corriger, à tout moment et sans préavis, le contenu. Toutefois, Millot Déménagement ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site.</p>
            <p>En conséquence, Millot Déménagement décline toute responsabilité pour toute interruption du site, survenance de bugs, toute inexactitude ou omission portant sur des informations disponibles sur le site, tout dommage résultant d'une intrusion frauduleuse d'un tiers ayant entraîné une modification des informations mises à disposition sur le site.</p>

            <p className="text-sm text-gray-500 mt-12">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
