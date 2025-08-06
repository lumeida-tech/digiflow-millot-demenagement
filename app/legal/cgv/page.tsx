import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function CGVPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-4xl mx-auto prose prose-lg">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Conditions Générales de Vente (CGV)
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Ces conditions régissent les ventes de services effectuées par Millot Déménagement.
            </p>

            <h2>Article 1 : Objet</h2>
            <p>Les présentes Conditions Générales de Vente (CGV) ont pour objet de définir les termes et conditions dans lesquels Millot Déménagement fournit ses services de déménagement et de garde-meuble à ses clients.</p>

            <h2>Article 2 : Devis et Commande</h2>
            <p>2.1. Tout service de déménagement ou de garde-meuble fait l'objet d'un devis préalable, établi gratuitement par Millot Déménagement sur la base des informations fournies par le client (volume, distance, nature des biens, services complémentaires).</p>
            <p>2.2. Le devis est valable pour une durée de [À compléter, ex: 30 jours] à compter de sa date d'émission. La commande est réputée ferme et définitive dès la signature du devis par le client et le versement de l'acompte convenu.</p>

            <h2>Article 3 : Prix et Modalités de Paiement</h2>
            <p>3.1. Les prix des services sont indiqués en euros toutes taxes comprises (TTC).</p>
            <p>3.2. Un acompte de [À compléter, ex: 30%] du montant total du devis est exigé à la signature de la commande. Le solde est payable au plus tard le jour de la prestation, avant le déchargement des biens.</p>
            <p>3.3. Tout retard de paiement entraînera l'application de pénalités de retard égales à trois fois le taux d'intérêt légal en vigueur, ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 euros, conformément à l'article L.441-6 du Code de commerce.</p>

            <h2>Article 4 : Obligations de Millot Déménagement</h2>
            <p>4.1. Millot Déménagement s'engage à réaliser la prestation avec professionnalisme et diligence, en respectant les délais convenus.</p>
            <p>4.2. Millot Déménagement est responsable des dommages causés aux biens du client pendant la prestation, sauf faute du client ou cas de force majeure. Une assurance de base est incluse, et des assurances complémentaires peuvent être souscrites par le client.</p>

            <h2>Article 5 : Obligations du Client</h2>
            <p>5.1. Le client s'engage à fournir des informations exactes et complètes lors de l'établissement du devis.</p>
            <p>5.2. Le client doit préparer les biens à déménager conformément aux instructions de Millot Déménagement (emballage, démontage si non inclus dans la formule).</p>
            <p>5.3. Le client doit être présent ou représenté lors du chargement et du déchargement des biens pour signer la lettre de voiture et signaler toute anomalie.</p>

            <h2>Article 6 : Annulation et Modification</h2>
            <p>6.1. Toute annulation ou modification de la commande par le client doit être notifiée par écrit à Millot Déménagement.</p>
            <p>6.2. Des frais d'annulation peuvent être appliqués en fonction du délai de préavis avant la date de la prestation, conformément aux barèmes en vigueur.</p>

            <h2>Article 7 : Litiges et Droit Applicable</h2>
            <p>7.1. En cas de litige, les parties s'efforceront de trouver une solution amiable.</p>
            <p>7.2. À défaut d'accord amiable, tout litige relatif à l'interprétation ou à l'exécution des présentes CGV sera soumis aux tribunaux compétents de Toulon, France.</p>
            <p>7.3. Les présentes CGV sont régies par le droit français.</p>

            <p className="text-sm text-gray-500 mt-12">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
