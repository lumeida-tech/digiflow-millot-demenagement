import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Handshake, Home, MapPin, Package, Star, Truck, Users } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section"



export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <AnimatedSection className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center text-center overflow-hidden">
          <Image
            src="/images/hero.jpg?height=1000&width=1920"
            alt="Millot Déménagement Hero"
            layout="fill"
            objectFit="cover"
            className="absolute blur-sm inset-0 z-0 brightness-75"
          />
          <div className="relative z-10 px-4 md:px-6 max-w-4xl space-y-6 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Votre Déménagement, Notre Expertise : Sérénité Garantie
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl opacity-90 ">
              Depuis plus de 45 ans, Millot Déménagement est votre partenaire de confiance à Toulon et dans le Var.
            </p>
           
            <Link href="/quote" passHref  >
              <Button size="lg" className="bg-primary-500 mt-4 hover:bg-primary-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                Demandez un devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        {/* Client/Partner Logos Slider */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-16 lg:py-20 bg-muted">
            <div className="container px-4 md:px-6">
              <h2 className="text-center text-2xl md:text-3xl font-bold mb-8 text-gray-800">Nos Partenaires de Confiance</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Image
                    key={i}
                    src={`/placeholder.svg?height=80&width=180&query=logo ${i + 1}`}
                    alt={`Partner Logo ${i + 1}`}
                    width={180}
                    height={80}
                    className="mx-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Brief Presentation */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28">
            <div className="container px-4 md:px-6 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-gray-800">
                Votre Déménagement en Toute Sérénité
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Depuis plus de 45 ans, Millot Déménagement est le spécialiste du déménagement à Toulon et dans le Var. Nous mettons notre expertise et notre savoir-faire au service des particuliers et des professionnels pour un déménagement sans stress, adapté à vos besoins et à votre budget.
              </p>
              <Link href="/about" passHref>
                <Button variant="link" className="mt-6 text-primary-500 hover:text-primary-600 text-lg">
                  En savoir plus sur notre histoire <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </section>
        </AnimatedSection>

        {/* Services Section */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28 bg-gray-50">
            <div className="container px-4 md:px-6">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Nos Services de Déménagement
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ServiceCard
                  icon={<Home className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Déménagement Particuliers"
                  description="Un service sur mesure pour votre déménagement résidentiel, de l'emballage au déballage."
                  link="/services/particuliers"
                />
                <ServiceCard
                  icon={<Users className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Déménagement Professionnels"
                  description="Transfert d'entreprise, bureaux, archives : une solution clé en main pour votre activité."
                  link="/services/professionnels"
                />
                <ServiceCard
                  icon={<Package className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Garde-Meuble Sécurisé"
                  description="Des solutions de stockage flexibles et sécurisées pour vos biens, courte ou longue durée."
                  link="/services/garde-meuble"
                />
                <ServiceCard
                  icon={<MapPin className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Déménagement Longue Distance"
                  description="Nous organisons votre déménagement partout en France avec efficacité et sécurité."
                  link="/services/longue-distance"
                />
                <ServiceCard
                  icon={<Truck className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Déménagement International"
                  description="Expertise et réseau mondial pour un déménagement serein vers l'étranger."
                  link="/services/international"
                />
                <ServiceCard
                  icon={<Handshake className="h-10 w-10 text-primary-500 group-hover:scale-110 transition-transform duration-300" />}
                  title="Services Spécifiques"
                  description="Transport d'objets lourds, fragiles, ou services de manutention spécialisés."
                  link="/services/specifiques"
                />
              </div>
              <div className="text-center mt-12">
                <Link href="/services" passHref>
                  <Button size="lg" className="bg-primary-500 hover:bg-primary-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                    Voir tous nos services <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Why Choose Us Section */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28">
            <div className="container px-4 md:px-6">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Pourquoi Choisir Millot Déménagement ?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard
                  icon={<CheckCircle className="h-10 w-10 text-green-600" />}
                  title="Entreprise Locale depuis 1995"
                  description="Une connaissance approfondie de la région de Toulon et du Var pour un service de proximité."
                />
                <FeatureCard
                  icon={<Star className="h-10 w-10 text-yellow-500" />}
                  title="Satisfaction Client 4.8/5"
                  description="Des centaines de clients satisfaits témoignent de notre professionnalisme et de notre qualité de service."
                />
                <FeatureCard
                  icon={<Handshake className="h-10 w-10 text-blue-600" />}
                  title="Devis Gratuit et Personnalisé"
                  description="Obtenez une estimation précise et sans engagement, adaptée à vos besoins spécifiques."
                />
                <FeatureCard
                  icon={<Truck className="h-10 w-10 text-orange-600" />}
                  title="Équipe Qualifiée et Expérimentée"
                  description="Nos déménageurs sont formés et expérimentés pour manipuler vos biens avec le plus grand soin."
                />
                <FeatureCard
                  icon={<CheckCircle className="h-10 w-10 text-purple-600" />}
                  title="Assurances et Certifications"
                  description="Nous opérons avec toutes les assurances nécessaires et respectons les normes de qualité les plus strictes."
                />
                <FeatureCard
                  icon={<Users className="h-10 w-10 text-teal-600" />}
                  title="Accompagnement Personnalisé"
                  description="Un conseiller dédié vous accompagne à chaque étape de votre projet de déménagement."
                />
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Testimonials Carousel */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28 bg-muted">
            <div className="container px-4 md:px-6">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Ce que disent nos clients
              </h2>
              {/* <div className="relative flex items-center justify-center">
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white p-3 rounded-lg shadow-md flex items-center space-x-2">
                  <Image src="/placeholder.svg?height=32&width=32" alt="Google My Business" width={32} height={32} />
                  <span className="font-semibold text-lg text-gray-700">4.8 <Star className="inline-block h-4 w-4 fill-yellow-500 text-yellow-500" /> (250+ avis)</span>
                </div>
                <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 gap-6 lg:gap-8 max-w-full lg:max-w-5xl mx-auto">
                  {testimonials.map((testimonial, index) => (
                    <Card key={index} className="min-w-[300px] md:min-w-[350px] lg:min-w-[400px] snap-center flex-shrink-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-4">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                        <p className="font-semibold text-gray-800">- {testimonial.author}</p>
                        <p className="text-sm text-gray-500">{testimonial.location}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div> */}
              <div className="text-center mt-12">
                <Link href="https://share.google/gjtQk9ztiLrfrWPpR" target="_blank" rel="noopener noreferrer" passHref>
                  <Button size="lg" variant="outline" className="border-primary-500 text-primary-500 hover:bg-primary-50 hover:text-primary-600 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                    Lire tous les avis Google <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Call to Action Section */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28 bg-primary-500 text-white text-center">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl  font-bold tracking-tight">
                Prêt pour un Déménagement rapide et sans souci ?
              </h2>
              <p className="text-lg md:text-xl opacity-90">
                Contactez-nous dès aujourd'hui pour obtenir votre devis gratuit et personnalisé.
              </p>
              <Link href="/quote" passHref>
                <Button size="lg" className="bg-white mt-4 text-primary-500 hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                  Demander un devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </section>
        </AnimatedSection>

        {/* FAQ Section */}
        <AnimatedSection>
          <section className="w-full py-12 md:py-20 lg:py-28">
            <div className="container px-4 md:px-6 max-w-3xl mx-auto">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight mb-12 text-gray-800">
                Questions Fréquentes
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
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
  link: string;
}

function ServiceCard({ icon, title, description, link }: ServiceCardProps) {
  return (
    <Link href={link} passHref>
      <Card className="group flex flex-col items-center text-center p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
        <CardHeader className="pb-4">
          <div className="p-4 bg-primary-100 rounded-full mb-4 inline-flex items-center justify-center">
            {icon}
          </div>
          <CardTitle className="text-xl font-bold text-gray-800">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-gray-600">{description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="flex flex-col items-center text-center p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="pb-4">
        <div className="p-4 bg-gray-100 rounded-full mb-4 inline-flex items-center justify-center">
          {icon}
        </div>
        <CardTitle className="text-xl font-bold text-gray-800">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-gray-600">{description}</CardDescription>
      </CardContent>
    </Card>
  )
}

const testimonials = [
  {
    quote: "Équipe très professionnelle et efficace. Mon déménagement s'est déroulé sans aucun problème. Je recommande vivement Millot Déménagement !",
    author: "Sophie L.",
    location: "Toulon",
    rating: 5,
  },
  {
    quote: "Un service impeccable du début à la fin. Le personnel est très aimable et prend soin de vos affaires. Excellent rapport qualité-prix.",
    author: "Marc D.",
    location: "La Seyne-sur-Mer",
    rating: 5,
  },
  {
    quote: "J'ai utilisé leurs services pour un garde-meuble, et tout est parfait. Locaux propres et sécurisés. Très satisfait.",
    author: "Nathalie P.",
    location: "Hyères",
    rating: 4,
  },
  {
    quote: "Déménagement international complexe géré avec brio. Millot Déménagement a été d'une aide précieuse. Merci !",
    author: "Jean-Luc R.",
    location: "Paris",
    rating: 5,
  },
  {
    quote: "Rapidité et efficacité. Mes meubles sont arrivés intacts. Une entreprise de confiance.",
    author: "Claire M.",
    location: "Fréjus",
    rating: 5,
  },
]

const faqs = [
  {
    question: "Comment obtenir un devis gratuit ?",
    answer: "Vous pouvez demander un devis gratuit directement sur notre site via le formulaire dédié, ou nous contacter par téléphone ou email. Nous vous recontacterons rapidement pour évaluer vos besoins.",
  },
  {
    question: "Quels types de déménagements proposez-vous ?",
    answer: "Nous proposons des déménagements pour particuliers et professionnels, des services de garde-meuble, ainsi que des déménagements longue distance et internationaux.",
  },
  {
    question: "Vos services incluent-ils l'emballage ?",
    answer: "Oui, nous proposons différentes formules incluant l'emballage de vos biens, du simple conditionnement au service complet où nous nous occupons de tout.",
  },
  {
    question: "Vos déménagements sont-ils assurés ?",
    answer: "Absolument. Tous nos déménagements sont couverts par une assurance responsabilité civile professionnelle, garantissant la sécurité de vos biens pendant le transport et la manutention.",
  },
  {
    question: "Combien de temps à l'avance faut-il réserver ?",
    answer: "Il est recommandé de réserver votre déménagement le plus tôt possible, idéalement 4 à 8 semaines à l'avance, surtout en période de forte demande (été, fin de mois).",
  },
]
