import { Navbar, Footer } from '@/components/layout'
import {
  ContactHero,
  ContactInfo,
  ContactForm,
  OfficeLocations,
  officeLocations,
} from '@/features/contact'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ContactHero />
      
      {/* Contact Info & Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      <OfficeLocations offices={officeLocations} />
      <Footer />
    </main>
  )
}
