import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Services() {
  const services = [
    {
      title: "Web Design",
      description: "Beautiful, user-centered designs that engage and convert. We create stunning visual experiences.",
      features: ["UI/UX Design", "Wireframing", "Prototyping", "Design Systems"],
    },
    {
      title: "Web Development",
      description: "Fast, scalable, and secure websites built with the latest technologies and best practices.",
      features: ["Frontend Development", "Backend Development", "Full Stack Solutions", "API Development"],
    },
    {
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: ["iOS Development", "Android Development", "React Native", "App Store Deployment"],
    },
    {
      title: "E-Commerce",
      description: "Powerful online stores that drive sales and provide seamless shopping experiences.",
      features: ["Store Setup", "Payment Integration", "Inventory Management", "Analytics"],
    },
    {
      title: "Digital Strategy",
      description: "Comprehensive digital strategies to help your business achieve its goals online.",
      features: ["Market Analysis", "Competitor Research", "Roadmap Planning", "Growth Strategy"],
    },
    {
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance to keep your digital products running smoothly.",
      features: ["24/7 Monitoring", "Updates & Patches", "Performance Optimization", "Technical Support"],
    },
  ]

  return (
    <>
      <Navigation />
      <main>
        {/* Hero */}
        <section className="relative min-h-96 md:min-h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-accent/10 to-transparent pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance animate-fade-in-up">
              Our <span className="text-accent">Services</span>
            </h1>
            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div
                  key={i}
                  className="smooth-transition group p-8 bg-card rounded-xl border border-border hover:border-accent hover:shadow-lg hover:translate-y-[-8px]"
                >
                  <div className="w-14 h-14 bg-accent rounded-lg mb-6 group-hover:scale-110 smooth-transition"></div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center text-sm">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 md:py-32 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-balance">Our Process</h2>
            <div className="grid md:grid-cols-4 gap-4 md:gap-8">
              {["Discovery", "Strategy", "Design", "Launch"].map((step, i) => (
                <div key={i} className="relative">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-center">{step}</h3>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-6 left-[60%] w-[40%] h-0.5 bg-accent/30"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
