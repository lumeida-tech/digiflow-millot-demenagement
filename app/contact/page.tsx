"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Facebook, Linkedin } from 'lucide-react'
import Image from "next/image"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    alert("Votre message a été envoyé ! Nous vous recontacterons bientôt.")
    // Reset form or redirect
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-5xl mx-auto">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Contactez-nous
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Nous sommes à votre écoute pour répondre à toutes vos questions et vous accompagner dans votre projet.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="p-8 bg-white rounded-lg shadow-xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Envoyez-nous un message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium leading-none">Nom complet</label>
                      <Input id="name" type="text" placeholder="Votre nom" required />
                    </div>
                  </div>
                  <div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                      <Input id="email" type="email" placeholder="Votre email" required />
                    </div>
                  </div>
                  <div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet</Label>
                      <Input id="subject" type="text" placeholder="Sujet de votre message" required />
                    </div>
                    <Label htmlFor="subject">Sujet</Label>
                    <Input id="subject" name="subject" type="text" placeholder="Sujet de votre message" required />
                  </div>
                  <div>
                    <Label htmlFor="message">Votre message</Label>
                    <Textarea id="message" name="message" placeholder="Écrivez votre message ici..." rows={6} required />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary-500 hover:bg-primary-600 text-white text-lg px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                    Envoyer le message
                  </Button>
                </form>
              </div>

              {/* Contact Info & Map */}
              <div className="space-y-8">
                <div className="p-8 bg-white rounded-lg shadow-xl">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Nos Coordonnées</h2>
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-center space-x-3">
                      <Mail className="h-6 w-6 text-primary-500 flex-shrink-0" />
                      <Link href="mailto:contact@demenagementsmillot.fr" className="hover:text-primary-500 transition-colors duration-200">contact@demenagementsmillot.fr</Link>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Phone className="h-6 w-6 text-primary-500 flex-shrink-0" />
                      <Link href="tel:+33494894272" className="hover:text-primary-500 transition-colors duration-200">04 94 89 42 72</Link>
                    </li>
                    <li className="flex items-start space-x-3">
                      <MapPin className="h-6 w-6 text-primary-500 flex-shrink-0 mt-1" />
                      <span>5 Avenue du Docteur Fontant, 83000 Toulon</span>
                    </li>
                  </ul>
                  <div className="mt-6 space-y-2 text-gray-700">
                    <h3 className="font-semibold">Horaires d'ouverture :</h3>
                    <p>Du Lundi au Vendredi : 8h00 - 18h00</p>
                    <p>Samedi : 9h00 - 12h00 (sur rendez-vous)</p>
                  </div>
                  <div className="flex space-x-6 mt-8 justify-center">
                    <Link href="https://www.facebook.com/profile.php?id=61551946142425&locale=fr_FR" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <Facebook className="h-8 w-8 text-gray-600 hover:text-primary-500 transition-colors duration-200" />
                    </Link>
                    <Link href="https://www.linkedin.com/company/d%C3%A9m%C3%A9nagements-millot/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin className="h-8 w-8 text-gray-600 hover:text-primary-500 transition-colors duration-200" />
                    </Link>
                  </div>
                </div>

                {/* Google Maps & Badge */}
                <div className="p-8 bg-white rounded-lg shadow-xl text-center">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Où nous trouver</h2>
                  <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 mb-6">
                    {/* Placeholder for Google Maps Embed */}
                    <p>Carte Google Maps ici (Intégrez votre code d'intégration Google Maps)</p>
                  </div>
                  <Link href="https://share.google/gjtQk9ztiLrfrWPpR" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-primary-500 hover:text-primary-600 transition-colors duration-200 font-semibold text-lg">
                    <Image src="/placeholder.svg?height=32&width=32" alt="Google My Business" width={32} height={32} />
                    <span>Voir notre fiche Google My Business</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}

interface LabelProps extends React.ComponentPropsWithoutRef<typeof Label> {}

function Label({ children, ...props }: LabelProps) {
  return (
    <label className="block text-sm font-medium text-gray-700 mb-1" {...props}>
      {children}
    </label>
  )
}
