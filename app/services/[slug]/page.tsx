import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, ArrowRight } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

// This is a placeholder for dynamic service data.
// In a real application, you would fetch this data based on the 'slug'.
const getServiceData = (slug: string) => {
  const servicesData: { [key: string]: any } = {
    "particuliers": {
      title: "Déménagement Particuliers",
      description: "Nous prenons en charge votre déménagement résidentiel de A à Z, avec des solutions adaptées à chaque besoin et budget. Que vous déménagiez un studio ou une grande maison, notre équipe expérimentée assure un service impeccable.",
      advantages: [
        "Formules personnalisées (économique, standard, luxe)",
        "Emballage et déballage professionnels",
        "Protection optimale de vos biens",
        "Déménageurs qualifiés et assurés",
        "Respect des délais et de votre budget",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Comment préparer mes cartons ?", answer: "Nous pouvons vous fournir des cartons et du matériel d'emballage, et vous conseiller sur les meilleures pratiques pour protéger vos affaires." },
        { question: "Puis-je déménager mes plantes ?", answer: "Oui, mais certaines précautions sont à prendre. Discutez-en avec votre conseiller pour les détails." },
      ],
    },
    "professionnels": {
      title: "Déménagement Professionnels",
      description: "Le transfert de votre entreprise nécessite une organisation rigoureuse et une exécution rapide pour minimiser l'interruption de votre activité. Millot Déménagement est expert en déménagement de bureaux, archives et équipements professionnels.",
      advantages: [
        "Planification et coordination détaillées",
        "Déménagement rapide pour minimiser l'interruption",
        "Manutention spécialisée pour équipements sensibles",
        "Confidentialité et sécurité des documents",
        "Solutions de stockage temporaire si nécessaire",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Comment gérer le déménagement de mon parc informatique ?", answer: "Nous avons des équipes spécialisées dans le transport et la réinstallation de matériel informatique sensible." },
        { question: "Puis-je déménager pendant le week-end ?", answer: "Oui, nous pouvons organiser votre déménagement en dehors des heures de bureau pour ne pas perturber votre activité." },
      ],
    },
    "garde-meuble": {
      title: "Garde-Meuble Sécurisé",
      description: "Besoin d'un espace de stockage temporaire ou à long terme ? Nos garde-meubles sont sécurisés, propres et adaptés à tous types de biens, du mobilier aux archives.",
      advantages: [
        "Box individuels et sécurisés",
        "Surveillance 24h/24 et 7j/7",
        "Accès facile et flexible",
        "Protection contre l'humidité et les nuisibles",
        "Différentes tailles de box disponibles",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Quelle est la durée minimale de location ?", answer: "La durée minimale est d'un mois, mais nous proposons des tarifs dégressifs pour les longues durées." },
        { question: "Mes biens sont-ils assurés en garde-meuble ?", answer: "Oui, une assurance de base est incluse, et des options d'assurance complémentaires sont disponibles." },
      ],
    },
    "longue-distance": {
      title: "Déménagement Longue Distance",
      description: "Que vous déménagiez à l'autre bout de la France ou dans une région voisine, nous organisons votre déménagement longue distance avec une logistique optimisée et un suivi personnalisé.",
      advantages: [
        "Optimisation des trajets et des coûts",
        "Suivi en temps réel de votre déménagement",
        "Protection renforcée pour le transport",
        "Livraison et installation à destination",
        "Expertise sur les réglementations routières",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Comment sont calculés les frais pour un déménagement longue distance ?", answer: "Les frais dépendent du volume, de la distance, de la formule choisie et des services additionnels. Un devis détaillé vous sera fourni." },
        { question: "Puis-je transporter ma voiture ?", answer: "Oui, nous pouvons organiser le transport de votre véhicule en complément de votre déménagement." },
      ],
    },
    "international": {
      title: "Déménagement International",
      description: "Déménager à l'étranger est un projet complexe. Grâce à notre réseau de partenaires mondiaux, nous gérons toutes les étapes de votre déménagement international, par voie terrestre, maritime ou aérienne.",
      advantages: [
        "Gestion des formalités douanières",
        "Emballage export et conteneurisation",
        "Transport multimodal (mer, air, route)",
        "Assistance à l'arrivée et dédouanement",
        "Réseau de partenaires fiables à l'étranger",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Quelles sont les formalités douanières ?", answer: "Les formalités varient selon le pays de destination. Notre équipe vous guidera à travers toutes les étapes nécessaires." },
        { question: "Puis-je emporter tous mes biens à l'étranger ?", answer: "Certains biens peuvent être soumis à des restrictions d'importation. Nous vous informerons des réglementations spécifiques à votre destination." },
      ],
    },
    "specifiques": {
      title: "Services Spécifiques",
      description: "Au-delà des déménagements classiques, nous proposons des services spécialisés pour le transport d'objets lourds, fragiles, ou nécessitant une manutention particulière (pianos, œuvres d'art, coffres-forts...).",
      advantages: [
        "Manutention d'objets lourds et fragiles",
        "Transport d'œuvres d'art et antiquités",
        "Démontage et remontage de mobilier complexe",
        "Mise en place de monte-meubles",
        "Nettoyage après déménagement",
      ],
      gallery: [
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
        "/placeholder.svg?height=400&width=600",
      ],
      faq: [
        { question: "Comment transportez-vous les pianos ?", answer: "Nous utilisons des équipements spécifiques et des techniques adaptées pour le transport sécurisé des pianos, qu'ils soient droits ou à queue." },
        { question: "Proposez-vous un service de nettoyage ?", answer: "Oui, nous pouvons organiser un service de nettoyage complet de votre ancien logement après le déménagement." },
      ],
    },
  }
  return servicesData[slug] || null
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceData(params.slug)

  if (!service) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1 py-12 md:py-20 lg:py-28 text-center">
          <div className="container px-4 md:px-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Service non trouvé</h1>
            <p className="text-lg text-gray-600 mb-8">Le service que vous recherchez n'existe pas ou a été déplacé.</p>
            <Link href="/services" passHref>
              <Button className="bg-primary-500 hover:bg-primary-600 text-white">Retour aux services</Button>
            </Link>
          </div>
        </main>
        <SiteFooter />
        <WhatsappButton />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section for Service */}
        <AnimatedSection className="w-full py-12 md:py-20 lg:py-28 bg-primary-500 text-white text-center">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              {service.description}
            </p>
            <Link href="/quote" passHref>
              <Button size="lg" className="bg-white text-primary-500 hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                Demander un devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        {/* Advantages Section */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Les Avantages de notre service {service.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.advantages.map((advantage: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg shadow-sm">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                    <p className="text-lg text-gray-700">{advantage}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Photo Gallery */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28 bg-muted">
            <div className="container px-4 md:px-6 max-w-5xl mx-auto">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Galerie Photo
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {service.gallery.map((src: string, index: number) => (
                  <div key={index} className="relative w-full h-60 rounded-lg overflow-hidden shadow-md">
                    <Image
                      src={src || "/placeholder.svg"}
                      alt={`${service.title} image ${index + 1}`}
                      layout="fill"
                      objectFit="cover"
                      className="hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Dedicated FAQ */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Questions Fréquentes sur le {service.title}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {service.faq.map((faq: { question: string; answer: string }, index: number) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:text-primary-500 transition-colors duration-200">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        </AnimatedSection>

        {/* CTA to Quote */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28 bg-primary-500 text-white text-center">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                Prêt à déménager avec {service.title} ?
              </h2>
              <p className="text-lg md:text-xl opacity-90">
                Obtenez un devis gratuit et personnalisé pour votre projet.
              </p>
              <Link href="/quote" passHref>
                <Button size="lg" className="bg-white text-primary-500 hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                  Demander un devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </section>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
