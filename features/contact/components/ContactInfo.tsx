import Image from 'next/image'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold text-primary mb-6">Contact Information</h2>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-display font-bold text-primary mb-1">Phone</h3>
            <p className="text-foreground/70">+1 (201) 555-1234</p>
            <p className="text-foreground/70">+1 (201) 555-5678</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-display font-bold text-primary mb-1">Email</h3>
            <p className="text-foreground/70">info@atlasworks.com</p>
            <p className="text-foreground/70">projects@atlasworks.com</p>
          </div>
        </div>

        <div className="flex gap-4">
          <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-display font-bold text-primary mb-1">Address</h3>
            <p className="text-foreground/70">123 Construction Ave</p>
            <p className="text-foreground/70">New York, NY 10001</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Clock className="text-accent flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="font-display font-bold text-primary mb-1">Business Hours</h3>
            <p className="text-foreground/70">Monday - Friday: 8am - 6pm</p>
            <p className="text-foreground/70">Saturday: 9am - 3pm</p>
          </div>
        </div>
      </div>

      {/* Large visual beside the contact form */}
      <div className="relative w-full h-[280px] md:h-[340px] rounded-sm overflow-hidden shadow-md">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85"
          alt="AtlasBuild Global Headquarters"
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
          unoptimized
        />
      </div>
    </div>
  )
}
