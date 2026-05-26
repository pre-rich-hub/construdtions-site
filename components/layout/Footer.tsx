import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
                <span className="font-bold text-primary text-lg">A</span>
              </div>
              <span className="font-bold text-xl">AtlasBuild</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Global construction and engineering company delivering complex projects across 18 countries for over 25 years.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-accent transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-6 text-accent uppercase tracking-wider text-sm">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Home</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Services</Link></li>
              <li><Link href="/projects" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Projects</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">About</Link></li>
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-6 text-accent uppercase tracking-wider text-sm">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services#commercial" className="text-primary-foreground/80 hover:text-accent transition-colors">Commercial Construction</Link></li>
              <li><Link href="/services#infrastructure" className="text-primary-foreground/80 hover:text-accent transition-colors">Infrastructure</Link></li>
              <li><Link href="/services#residential" className="text-primary-foreground/80 hover:text-accent transition-colors">Residential Development</Link></li>
              <li><Link href="/services#industrial" className="text-primary-foreground/80 hover:text-accent transition-colors">Industrial Facilities</Link></li>
              <li><Link href="/services#renovation" className="text-primary-foreground/80 hover:text-accent transition-colors">Renovation & Modernization</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-6 text-accent uppercase tracking-wider text-sm">Get in Touch</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-accent" />
                <div className="text-primary-foreground/80">
                  <div>Global Headquarters</div>
                  <div>New York, USA</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-accent" />
                <a href="tel:+12015551234" className="text-primary-foreground/80 hover:text-accent transition-colors">+1 (201) 555-1234</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-accent" />
                <a href="mailto:info@atlasbuildbuild.com" className="text-primary-foreground/80 hover:text-accent transition-colors">info@atlasbuild.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 my-12" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p className="text-primary-foreground/70">
            &copy; 2025 AtlasBuild Group. All rights reserved.
          </p>

          {/* Legal Links */}
          <div className="flex gap-6 text-primary-foreground/70">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-accent transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
