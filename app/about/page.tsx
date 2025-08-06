import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle, Award, Users, Handshake, ArrowRight } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function AboutPage() {
return (
  <div className="flex flex-col min-h-screen bg-background text-foreground">
    <SiteHeader />
    <main className="flex-1">
      {/* Hero Section */}
      <AnimatedSection className="w-full py-12 md:py-20 lg:py:28 bg-primary-500 text-white text-center">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            À propos de Millot Déménagement
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Votre partenaire de confiance pour un déménagement serein depuis plus de 45 ans.
          </p>
        </div>
      </AnimatedSection>

      {/* History and Commitments */}
      <AnimatedSection>
        <section className="w-full py-12 md:py-20 lg:py-28">
          <div className="container px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-800">
                Notre Histoire et Nos Engagements
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fondée en 1978, Millot Déménagement est une entreprise familiale ancrée à Toulon et dans le Var. Forts de plus de quatre décennies d'expérience, nous avons bâti notre réputation sur la qualité de nos services, le respect de nos engagements et la satisfaction de nos clients.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Notre mission est de rendre votre déménagement aussi simple et serein que possible. Nous nous engageons à offrir un service personnalisé, professionnel et sécurisé, en traitant vos biens avec le plus grand soin.
              </p>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span>Expertise de plus de 45 ans</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span>Service client dédié et réactif</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span>Respect de l'environnement dans nos pratiques</span>
                </li>
              </ul>
            </div>
            <div className="relative w-full h-80 md:h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=500&width=800"
                alt="Millot Déménagement History"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Team Values */}
      <AnimatedSection>
        <section className="w-full py-12 md:py-20 lg:py-28 bg-muted">
          <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
              Nos Valeurs Fondamentales
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ValueCard
                icon={<Handshake className="h-12 w-12 text-primary-500" />}
                title="Confiance"
                description="Nous bâtissons des relations durables basées sur la transparence et la fiabilité."
              />
              <ValueCard
                icon={<Award className="h-12 w-12 text-primary-500" />}
                title="Excellence"
                description="Nous visons la perfection dans chaque détail de nos prestations."
              />
              <ValueCard
                icon={<Users className="h-12 w-12 text-primary-500" />}
                title="Humanité"
                description="Nous mettons l'humain au cœur de nos préoccupations, pour nos clients et nos équipes."
              />
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Certifications and Assurances */}
      <AnimatedSection>
        <section className="w-full py-12 md:py-20 lg:py-28">
          <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
              Nos Certifications et Assurances
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Pour votre tranquillité d'esprit, Millot Déménagement est certifié et assuré, garantissant un service de la plus haute qualité et une protection optimale de vos biens.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="Certification 1"
                width={100}
                height={100}
                className="mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="Certification 2"
                width={100}
                height={100}
                className="mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="Assurance 1"
                width={100}
                height={100}
                className="mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="Assurance 2"
                width={100}
                height={100}
                className="mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection>
        <section className="w-full py-12 md:py-20 lg:py-28 bg-primary-500 text-white text-center">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              Prêt à nous faire confiance pour votre déménagement ?
            </h2>
            <p className="text-lg md:text-xl opacity-90">
              Contactez notre équipe pour discuter de votre projet.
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

interface ValueCardProps {
icon: React.ReactNode;
title: string;
description: string;
}

function ValueCard({ icon, title, description }: ValueCardProps) {
return (
  <div className="flex flex-col items-center space-y-4 p-6 rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow duration-300">
    <div className="p-4 bg-primary-100 rounded-full inline-flex items-center justify-center">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 text-center">{description}</p>
  </div>
)
}
