"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, UploadCloud, PhoneCall } from 'lucide-react'
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import WhatsappButton from "@/components/whatsapp-button"
import AnimatedSection from "@/components/animated-section" // Import AnimatedSection

export default function QuotePage() {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [showCallbackPopup, setShowCallbackPopup] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    alert("Votre demande de devis a été envoyée ! Nous vous contacterons bientôt.")
    // Reset form or redirect
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20 lg:py-28">
        <AnimatedSection>
          <div className="container px-4 md:px-6 max-w-3xl mx-auto">
            <h1 className="text-center text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-800">
              Demandez un devis gratuit
            </h1>
            <p className="text-center text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
              Remplissez ce formulaire pour obtenir une estimation personnalisée de votre déménagement.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8 p-8 bg-white rounded-lg shadow-xl">
              {/* Step 1: Prestation & Volume */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">1. Votre Prestation</h2>
                <div>
                  <Label htmlFor="prestation">Type de prestation</Label>
                  <Select name="prestation" required>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Sélectionnez le type de déménagement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="particulier">Déménagement Particulier</SelectItem>
                      <SelectItem value="professionnel">Déménagement Professionnel</SelectItem>
                      <SelectItem value="garde-meuble">Garde-Meuble</SelectItem>
                      <SelectItem value="longue-distance">Déménagement Longue Distance</SelectItem>
                      <SelectItem value="international">Déménagement International</SelectItem>
                      <SelectItem value="specifique">Service Spécifique</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="volume">Volume estimé (en m³)</Label>
                  <Input id="volume" name="volume" type="number" placeholder="Ex: 20" min="1" required />
                </div>
              </div>

              {/* Step 2: Dates & Villes */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">2. Détails du Déménagement</h2>
                <div>
                  <Label htmlFor="date">Date souhaitée</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Sélectionnez une date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="city-departure">Ville de départ</Label>
                  <Input id="city-departure" name="city-departure" type="text" placeholder="Ex: Toulon" required />
                </div>
                <div>
                  <Label htmlFor="city-arrival">Ville d'arrivée</Label>
                  <Input id="city-arrival" name="city-arrival" type="text" placeholder="Ex: Marseille" required />
                </div>
              </div>

              {/* Step 3: Infos Perso & Fichiers */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">3. Vos Coordonnées</h2>
                <div>
                  <Label htmlFor="name">Nom complet</Label>
                  <Input id="name" name="name" type="text" placeholder="Votre nom" required />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="Votre email" required />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="Votre numéro de téléphone" required />
                </div>
                <div>
                  <Label htmlFor="message">Informations complémentaires (facultatif)</Label>
                  <Textarea id="message" name="message" placeholder="Décrivez vos besoins spécifiques..." rows={4} />
                </div>
                <div>
                  <Label htmlFor="files" className="block mb-2">Ajouter des photos/vidéos (facultatif)</Label>
                  <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Cliquez pour télécharger</span> ou glissez-déposez</p>
                        <p className="text-xs text-gray-500">SVG, PNG, JPG ou GIF (MAX. 800x400px)</p>
                      </div>
                      <Input id="dropzone-file" name="files" type="file" className="hidden" multiple />
                    </label>
                  </div>
                </div>
              </div>

              {/* Callback Option */}
              <div className="flex items-center space-x-2">
                <Checkbox id="callback" onCheckedChange={(checked) => setShowCallbackPopup(!!checked)} />
                <Label htmlFor="callback">Être rappelé par un conseiller</Label>
              </div>

              {/* RGPD Consent */}
              <div className="flex items-center space-x-2">
                <Checkbox id="rgpd-consent" required />
                <Label htmlFor="rgpd-consent">
                  J'accepte la politique de confidentialité et les conditions générales de service.
                  <Link href="/legal/rgpd" className="text-primary-500 hover:underline ml-1">Lire les CGV/RGPD.</Link>
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary-500 hover:bg-primary-600 text-white text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105">
                Envoyer ma demande de devis
              </Button>
            </form>

            {showCallbackPopup && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md w-full text-center space-y-6">
                  <PhoneCall className="h-16 w-16 text-primary-500 mx-auto" />
                  <h3 className="text-2xl font-bold text-gray-800">Demande de Rappel</h3>
                  <p className="text-gray-700">
                    Un conseiller Millot Déménagement vous recontactera très prochainement au numéro fourni.
                  </p>
                  <Button onClick={() => setShowCallbackPopup(false)} className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-full">
                    Fermer
                  </Button>
                </div>
              </div>
            )}
          </div>
        </AnimatedSection>
      </main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  )
}
