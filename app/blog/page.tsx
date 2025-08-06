import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function BlogPage() {
  const blogPosts = [
    {
      title: "5 Astuces pour un Déménagement Facile et Sans Stress",
      description: "Découvrez nos meilleurs conseils pour organiser votre déménagement en toute sérénité, de l'emballage au jour J.",
      image: "/placeholder.svg?height=200&width=300",
      date: "15 Juillet 2024",
      slug: "astuces-demenagement-facile",
    },
    {
      title: "Garde-Meuble : La Solution Idéale pour Vos Besoins de Stockage",
      description: "Explorez les avantages du garde-meuble et comment choisir l'option la plus adaptée à vos biens.",
      image: "/placeholder.svg?height=200&width=300",
      date: "01 Juillet 2024",
      slug: "garde-meuble-solution-stockage",
    },
    {
      title: "Déménagement International : Les Étapes Clés à Connaître",
      description: "Un guide complet pour préparer votre déménagement à l'étranger, des formalités douanières au transport.",
      image: "/placeholder.svg?height=200&width=300",
      date: "20 Juin 2024",
      slug: "demenagement-international-etapes",
    },
    {
      title: "Comment Bien Choisir Votre Déménageur à Toulon ?",
      description: "Critères essentiels pour sélectionner une entreprise de déménagement fiable et professionnelle dans le Var.",
      image: "/placeholder.svg?height=200&width=300",
      date: "05 Juin 2024",
      slug: "choisir-demenageur-toulon",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-5xl mx-auto">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Notre Blog
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Retrouvez nos conseils, astuces et actualités pour un déménagement réussi et serein.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <BlogPostCard key={index} {...post} />
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-gray-700">
                Plus d'articles à venir ! Restez connectés pour nos prochaines publications.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}

interface BlogPostCardProps {
  title: string;
  description: string;
  image: string;
  date: string;
  slug: string;
}

function BlogPostCard({ title, description, image, date, slug }: BlogPostCardProps) {
  return (
    <Card className="flex flex-col rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="relative w-full h-48">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          layout="fill"
          objectFit="cover"
          className="hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6 flex flex-col flex-grow">
        <p className="text-sm text-gray-500 mb-2">{date}</p>
        <CardTitle className="text-xl font-bold text-gray-800 mb-3">{title}</CardTitle>
        <CardDescription className="text-gray-600 flex-grow mb-4">{description}</CardDescription>
        <Link href={`/blog/${slug}`} passHref>
          <Button variant="link" className="text-primary-500 hover:text-primary-600 p-0 h-auto">
            Lire l'article <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
