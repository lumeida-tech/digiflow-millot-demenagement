"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from 'lucide-react'
import Link from "next/link"

export default function WhatsappButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href="https://wa.me/33494894272" target="_blank" rel="noopener noreferrer" aria-label="Contactez-nous sur WhatsApp">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      </Link>
    </div>
  )
}
