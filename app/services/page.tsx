import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Home, Users, Package, MapPin, Truck, Handshake } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function ServicesPage() {
  const services = [
    {
      title: "Déménagement Particuliers",
      description: "Un service sur mesure pour votre déménagement résidentiel, de l'emballage au déballage.",
      icon: <Home className="h-10 w-10 text-primary-500" />,
      slug: "particuliers",
    },
    {
      title: "Déménagement Professionnels",
      description: "Transfert d'entreprise, bureaux, archives : une solution clé en main pour votre activité.",
      icon: <Users className="h-10 w-10 text-primary-500" />,
      slug: "professionnels",
    },
    {
      title: "Garde-Meuble Sécurisé",
      description: "Des solutions de stockage flexibles et sécurisées pour vos biens, courte ou longue durée.",
      icon: <Package className="h-10 w-10 text-primary-500" />,
      slug: "garde-meuble",
    },
    {
      title: "Déménagement Longue Distance",
      description: "Nous organisons votre déménagement partout en France avec efficacité et sécurité.",
      icon: <MapPin className="h-10 w-10 text-primary-500" />,
      slug: "longue-distance",
    },
    {
      title: "Déménagement International",
      description: "Expertise et réseau mondial pour un déménagement serein vers l'étranger.",
      icon: <Truck className="h-10 w-10 text-primary-500" />,
      slug: "international",
    },
    {
      title: "Services Spécifiques",
      description: "Transport d'objets lourds, fragiles, ou services de manutention spécialisés.",
      icon: <Handshake className="h-10 w-10 text-primary-500" />,
      slug: "specifiques",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Nos Services de Déménagement
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Découvrez l'ensemble de nos prestations adaptées à tous vos besoins, que vous soyez un particulier ou un professionnel.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>

            <div className="mt-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-gray-800">
                Besoin d'un devis personnalisé ?
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                Contactez-nous pour une étude gratuite et sans engagement de votre projet de déménagement.
              </p>
              <Link href="/quote" passHref>
                <Button size="lg" className="bg-primary-500 hover:bg-primary-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                  Demander un devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  slug: string;
}

function ServiceCard({ icon, title, description, slug }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} passHref>
      <Card className="group flex flex-col items-center text-center p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
        <CardHeader className="pb-4">
          <div className="p-4 bg-primary-100 rounded-full mb-4 inline-flex items-center justify-center">
            {icon}
          </div>
          <CardTitle className="text-xl font-bold text-gray-800">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-gray-600">{description}</CardDescription>
          <Button variant="link" className="mt-4 text-primary-500 hover:text-primary-600">
            En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}
