import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-0">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-fade-in-up">
                <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                  Build Your <span className="text-accent">Digital Future</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  We create stunning, high-performance digital experiences that drive results. From concept to launch,
                  we're with you every step.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/contact"
                    className="smooth-transition px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 inline-flex items-center justify-center"
                  >
                    Get Started
                  </Link>
                  <Link
                    href="/about"
                    className="smooth-transition px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground inline-flex items-center justify-center"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              <div className="relative h-96 md:h-full animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-primary rounded-2xl opacity-10"></div>
                <div className="absolute inset-8 border-2 border-accent rounded-xl opacity-20"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Choose Us</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We combine creative design with cutting-edge technology to deliver results
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Fast Performance",
                  description: "Lightning-quick load times and smooth interactions for the best user experience",
                },
                {
                  title: "Responsive Design",
                  description: "Beautiful on every device, from mobile phones to large desktop screens",
                },
                {
                  title: "SEO Optimized",
                  description: "Built with SEO best practices to help your business get found online",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="smooth-transition p-8 bg-card rounded-xl border border-border hover:border-accent hover:shadow-lg hover:translate-y-[-4px]"
                >
                  <div className="w-12 h-12 bg-accent rounded-lg mb-4"></div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Ready to Transform Your Business?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
              Let's work together to create something amazing. Get in touch with us today.
            </p>
            <Link
              href="/contact"
              className="smooth-transition inline-block px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90"
            >
              Start Your Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
