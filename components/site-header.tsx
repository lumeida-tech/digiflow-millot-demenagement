"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from 'lucide-react'

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm py-4 px-4 md:px-6 flex items-center justify-between">
      <Link href="/" className="relative flex items-center w-[120px] h-[100px] lg:w-[180px] lg:h-[50px]">
        <Image
          src="/images/millot-logo.png"
          alt="Millot Déménagement Logo"
          fill // Make the image fill its parent container
          objectFit="contain" // Ensure the logo fits within the container while maintaining aspect ratio
        />
        {/* Le texte "Millot Déménagement" est masqué car le logo contient déjà le nom */}
      </Link>
      <nav className="hidden lg:flex items-center space-x-8">
        <NavLink href="/">Accueil</NavLink>
        <NavLink href="/services">Nos Services</NavLink>
        <NavLink href="/about">À propos</NavLink>
        <NavLink href="/contact">Contact</NavLink>
        <NavLink href="/blog">Blog</NavLink>
      </nav>
      <div className="hidden lg:block">
        <Link href="/quote" passHref>
          <Button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:scale-105">
            Demander un devis
          </Button>
        </Link>
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <Link href="/" className="relative flex items-center w-[120px] h-[27px] mb-6">
            <Image
              src="/images/millot-logo.png"
              alt="Millot Déménagement Logo"
              fill
              objectFit="contain"
            />
            {/* Le texte "Millot Déménagement" est masqué car le logo contient déjà le nom */}
          </Link>
          <div className="grid gap-4 py-4">
            <NavLink href="/">Accueil</NavLink>
            <NavLink href="/services">Nos Services</NavLink>
            <NavLink href="/about">À propos</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <Link href="/quote" passHref>
              <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-full shadow-md">
                Demander un devis
              </Button>
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="text-lg font-medium text-gray-700 hover:text-primary-500 transition-colors duration-200"
    >
      {children}
    </Link>
  )
}
