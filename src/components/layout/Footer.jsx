import { Link } from 'react-router-dom'
import { Instagram, Send, Phone, MapPin, Heart, Cake } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white/80">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 gradient-pink rounded-full flex items-center justify-center">
                <Cake className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display text-white">Yumnin Cake</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Creating beautiful and delicious cakes for your special moments. 
              Every cake is made with love and the finest ingredients.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { path: '/', label: 'Home' },
                { path: '/menu', label: 'Menu' },
                { path: '/gallery', label: 'Gallery' },
                { path: '/about', label: 'About Us' },
                { path: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-primary-DEFAULT transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary-DEFAULT flex-shrink-0" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-primary-DEFAULT flex-shrink-0" />
                <span>Jl. Mawar No. 10, Jakarta</span>
              </div>
              <div className="flex items-center gap-3">
                <Send size={18} className="text-primary-DEFAULT flex-shrink-0" />
                <span>hello@yumnincake.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-DEFAULT transition-all flex items-center justify-center hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-DEFAULT transition-all flex items-center justify-center hover:scale-110"
                aria-label="TikTok"
              >
                <Send size={20} />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary-DEFAULT transition-all flex items-center justify-center hover:scale-110"
                aria-label="WhatsApp"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            &copy; {currentYear} Yumnin Cake. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart size={16} className="text-primary-DEFAULT" /> for sweet moments
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
