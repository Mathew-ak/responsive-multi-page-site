import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg"></div>
              <span className="font-bold text-lg">BuildStudio</span>
            </div>
            <p className="text-sm opacity-75 leading-relaxed">
              Creating amazing digital experiences for forward-thinking businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <Link href="/" className="hover:opacity-100 smooth-transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:opacity-100 smooth-transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100 smooth-transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:opacity-100 smooth-transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <Link href="/services" className="hover:opacity-100 smooth-transition">
                  Web Design
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100 smooth-transition">
                  Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100 smooth-transition">
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-100 smooth-transition">
                  E-Commerce
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm opacity-75">
              <li>Email: hello@buildstudio.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
          <p>&copy; {currentYear} BuildStudio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:opacity-100 smooth-transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:opacity-100 smooth-transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
