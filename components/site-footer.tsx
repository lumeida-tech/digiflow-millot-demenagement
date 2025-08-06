import Link from "next/link"
import { Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

export default function SiteFooter() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-12 md:py-16 lg:py-20">
      <div className="container px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="space-y-4">
          <Link href="/" className="relative flex items-center w-[120px] h-[27px] lg:w-[180px] lg:h-[40px]">
            <Image
              src="/images/millot-logo.png"
              alt="Millot Déménagement Logo"
              fill
              objectFit="contain"
            />
            {/* Le texte "Millot Déménagement" est masqué car le logo contient déjà le nom */}
          </Link>
          <p className="text-sm leading-relaxed">
            Votre partenaire de confiance pour tous vos déménagements à Toulon, dans le Var et au-delà.
            Depuis plus de 45 ans, nous vous accompagnons avec expertise et sérénité.
          </p>
          <div className="flex space-x-4 mt-4">
            <Link href="https://www.facebook.com/profile.php?id=61551946142425&locale=fr_FR" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-primary-500 transition-colors duration-200" />
            </Link>
            <Link href="https://www.linkedin.com/company/d%C3%A9m%C3%A9nagements-millot/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6 text-gray-400 hover:text-primary-500 transition-colors duration-200" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Liens Rapides</h3>
          <ul className="space-y-2">
            <li><Link href="/services" className="hover:text-primary-500 transition-colors duration-200">Nos Services</Link></li>
            <li><Link href="/about" className="hover:text-primary-500 transition-colors duration-200">À propos</Link></li>
            <li><Link href="/quote" className="hover:text-primary-500 transition-colors duration-200">Demander un devis</Link></li>
            <li><Link href="/blog" className="hover:text-primary-500 transition-colors duration-200">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-primary-500 transition-colors duration-200">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Contactez-nous</h3>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-gray-400" />
              <Link href="mailto:contact@demenagementsmillot.fr" className="hover:text-primary-500 transition-colors duration-200">contact@demenagementsmillot.fr</Link>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="h-5 w-5 text-gray-400" />
              <Link href="tel:+33494894272" className="hover:text-primary-500 transition-colors duration-200">04 94 89 42 72</Link>
            </li>
            <li className="flex items-start space-x-2">
              <MapPin className="h-5 w-5 text-gray-400 mt-1" />
              <span>5 Avenue du Docteur Fontant, 83000 Toulon</span>
            </li>
            <li>
              <p className="text-sm mt-2">Horaires :</p>
              <p className="text-sm">Du Lundi au Vendredi : 8h00 - 18h00</p>
              <p className="text-sm">Samedi : 9h00 - 12h00 (sur rendez-vous)</p>
            </li>
          </ul>
        </div>

        {/* Newsletter / Google Business */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Restez Informés</h3>
          <p className="text-sm">Abonnez-vous à notre newsletter pour recevoir nos actualités et conseils.</p>
          <form className="flex gap-2">
            <Input type="email" placeholder="Votre email" className="flex-1 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500" />
            <Button type="submit" className="bg-primary-500 hover:bg-primary-600 text-white">S'abonner</Button>
          </form>
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-white mb-2">Notre Fiche Google</h3>
            <Link href="https://share.google/gjtQk9ztiLrfrWPpR" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-gray-400 hover:text-primary-500 transition-colors duration-200">
              <Image src="/placeholder.svg?height=24&width=24" alt="Google" width={24} height={24} />
              <span>Voir nos avis sur Google</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="container px-4 md:px-6 border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Millot Déménagement. Tous droits réservés.</p>
        <nav className="flex justify-center space-x-4 mt-2">
          <Link href="/legal/mentions-legales" className="hover:text-primary-500 transition-colors duration-200">Mentions Légales</Link>
          <Link href="/legal/cgv" className="hover:text-primary-500 transition-colors duration-200">CGV</Link>
          <Link href="/legal/rgpd" className="hover:text-primary-500 transition-colors duration-200">RGPD</Link>
        </nav>
      </div>
    </footer>
  )
}
