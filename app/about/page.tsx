import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function About() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative min-h-96 md:min-h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary/10 to-transparent pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance animate-fade-in-up">
              About <span className="text-accent">BuildStudio</span>
            </h1>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              We are a team of passionate designers and developers creating digital experiences that matter.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-balance">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  BuildStudio was founded on the belief that great design and powerful technology should work together
                  seamlessly. We've been helping businesses bring their digital visions to life since 2020.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our team of experts combines years of experience in web design, development, and digital strategy to
                  deliver solutions that exceed expectations.
                </p>
              </div>
              <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-12 text-primary-foreground space-y-4">
                <div className="text-5xl font-bold">500+</div>
                <p className="text-lg">Projects Completed</p>
                <div className="h-0.5 bg-primary-foreground/30 w-20"></div>
                <p className="text-sm opacity-80">Delivering excellence across industries</p>
              </div>
            </div>

            {/* Team */}
            <div className="mt-20">
              <h2 className="text-4xl font-bold mb-12 text-center text-balance">Our Values</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Innovation",
                    description: "Always pushing boundaries and exploring new possibilities in design and technology",
                  },
                  {
                    title: "Quality",
                    description: "Uncompromising attention to detail in every pixel and line of code",
                  },
                  {
                    title: "Partnership",
                    description: "Your success is our success. We collaborate closely with every client",
                  },
                ].map((value, i) => (
                  <div
                    key={i}
                    className="p-8 bg-muted/30 rounded-xl border border-border hover:border-accent smooth-transition"
                  >
                    <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
