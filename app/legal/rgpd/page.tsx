import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function RGPDPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-4xl mx-auto prose prose-lg">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Politique de Confidentialité (RGPD)
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Nous nous engageons à protéger vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD).
            </p>

            <h2>1. Collecte des données personnelles</h2>
            <p>Nous collectons des données personnelles lorsque vous utilisez notre site web, notamment lorsque vous remplissez un formulaire de contact, demandez un devis, ou naviguez sur notre site. Les types de données collectées peuvent inclure :</p>
            <ul>
              <li>Nom, prénom</li>
              <li>Adresse e-mail</li>
              <li>Numéro de téléphone</li>
              <li>Adresse postale (pour les devis de déménagement)</li>
              <li>Informations relatives à votre projet de déménagement (volume, dates, villes)</li>
              <li>Données de navigation (adresse IP, pages visitées, durée de visite) via les cookies.</li>
            </ul>

            <h2>2. Finalités de la collecte</h2>
            <p>Vos données personnelles sont collectées dans les buts suivants :</p>
            <ul>
              <li>Traitement de vos demandes de devis et de contact</li>
              <li>Gestion de la relation client</li>
              <li>Amélioration de nos services et de votre expérience utilisateur</li>
              <li>Réalisation d'analyses statistiques et de marketing (avec votre consentement si nécessaire)</li>
              <li>Respect de nos obligations légales et réglementaires</li>
            </ul>

            <h2>3. Destinataires des données</h2>
            <p>Vos données personnelles sont destinées à Millot Déménagement. Elles ne sont pas vendues, louées ou échangées avec des tiers à des fins commerciales. Elles peuvent être partagées avec nos partenaires techniques (hébergeur, prestataire de services informatiques) dans la stricte limite nécessaire à l'exécution de leurs missions.</p>

            <h2>4. Durée de conservation des données</h2>
            <p>Vos données personnelles sont conservées pour la durée nécessaire à la réalisation des finalités pour lesquelles elles ont été collectées, et conformément aux exigences légales et réglementaires. Par exemple, les données relatives aux devis sont conservées pendant [À compléter, ex: 3 ans] après le dernier contact.</p>

            <h2>5. Vos droits (RGPD)</h2>
            <p>Conformément au RGPD, vous disposez des droits suivants concernant vos données personnelles :</p>
            <ul>
              <li><strong>Droit d'accès :</strong> Obtenir la confirmation que vos données sont traitées et en obtenir une copie.</li>
              <li><strong>Droit de rectification :</strong> Demander la correction de données inexactes ou incomplètes.</li>
              <li><strong>Droit à l'effacement ("droit à l'oubli") :</strong> Demander la suppression de vos données dans certaines conditions.</li>
              <li><strong>Droit à la limitation du traitement :</strong> Demander la suspension du traitement de vos données dans certaines situations.</li>
              <li><strong>Droit à la portabilité des données :</strong> Recevoir vos données dans un format structuré et couramment utilisé.</li>
              <li><strong>Droit d'opposition :</strong> Vous opposer au traitement de vos données pour des raisons légitimes.</li>
              <li><strong>Droit de retirer votre consentement :</strong> Retirer votre consentement à tout moment pour les traitements basés sur celui-ci.</li>
            </ul>
            <p>Pour exercer ces droits, veuillez nous contacter par e-mail à <a href="mailto:contact@demenagementsmillot.fr" className="text-primary-500 hover:underline">contact@demenagementsmillot.fr</a> ou par courrier à l'adresse de notre siège social.</p>

            <h2>6. Sécurité des données</h2>
            <p>Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre l'accès non autorisé, la modification, la divulgation ou la destruction.</p>

            <h2>7. Cookies</h2>
            <p>Notre site utilise des cookies pour améliorer votre expérience de navigation. Un bandeau de consentement aux cookies sera mis en place pour vous permettre de gérer vos préférences.</p>

            <h2>8. Modifications de la politique de confidentialité</h2>
            <p>Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec la date de la dernière mise à jour.</p>

            <p className="text-sm text-gray-500 mt-12">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
