import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Star, MapPin, Calendar, Award, Mail, Phone } from "lucide-react"

export default function ChefProfilePage({ params }: { params: { id: string } }) {
  // Datos de ejemplo - en producción vendrían de una API
  const chef = {
    id: params.id,
    name: "Elena Martínez",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/professional-female-chef-5jl5yuz6r3PdmpGw6xBPxMKe5Xg3Fn.png",
    specialty: "Cocina Mediterránea",
    rating: 5.0,
    reviews: 247,
    experience: "15 años",
    location: "Barcelona, España",
    bio: "Chef profesional especializada en cocina mediterránea con más de 15 años de experiencia en restaurantes de prestigio. Apasionada por los ingredientes locales y las recetas tradicionales con un toque moderno.",
    education: [
      "Le Cordon Bleu París - Diploma de Cocina",
      "Basque Culinary Center - Especialización en Cocina Mediterránea",
    ],
    expertise: [
      "Cocina Mediterránea Moderna",
      "Cocina Tradicional Española",
      "Maridaje de Vinos",
      "Cocina de Temporada",
    ],
    achievements: [
      "Estrella Michelin 2022-2024",
      "Premio Best Chef Mediterranean 2023",
      "Finalista Top Chef España 2021",
    ],
    gallery: [
      { id: 1, image: "/elegant-food-photography-dark-background.jpg", title: "Creación Gourmet" },
      { id: 2, image: "/gourmet-mushroom-risotto-plated-elegantly.jpg", title: "Risotto de Autor" },
      { id: 3, image: "/glazed-salmon-fillet-with-vegetables-fine-dining.jpg", title: "Salmón Premium" },
      { id: 4, image: "/elegant-chocolate-tart-dessert-gourmet.jpg", title: "Postre Artesanal" },
    ],
    services: [
      {
        id: 1,
        name: "Cena Privada",
        description: "Experiencia gastronómica exclusiva en tu hogar con menú personalizado",
        price: "€250-500",
        duration: "3-4 horas",
      },
      {
        id: 2,
        name: "Clase de Cocina",
        description: "Aprende técnicas profesionales en sesiones personalizadas",
        price: "€150/hora",
        duration: "Flexible",
      },
      {
        id: 3,
        name: "Asesoría Gastronómica",
        description: "Consultoría para restaurantes y proyectos culinarios",
        price: "€200/hora",
        duration: "A convenir",
      },
    ],
    testimonials: [
      {
        id: 1,
        author: "Miguel Sánchez",
        rating: 5,
        text: "Elena preparó una cena increíble para nuestro aniversario. Cada plato fue una obra de arte.",
      },
      {
        id: 2,
        author: "Laura Pérez",
        rating: 5,
        text: "Las clases con Elena son fantásticas. He aprendido técnicas que uso constantemente.",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
            <div className="h-48 w-48 shrink-0 overflow-hidden rounded-full border-4 border-white/20">
              <img src={chef.image || "/placeholder.svg"} alt={chef.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="mb-2">
                <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                  Chef Profesional
                </span>
              </div>
              <h1 className="mb-3 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {chef.name}
              </h1>
              <p className="mb-4 text-xl text-white/90">{chef.specialty}</p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-white/80 md:justify-start">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{chef.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{chef.experience} de experiencia</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{chef.rating}</span>
                  <span>({chef.reviews} reseñas)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Biography */}
            <Card>
              <CardHeader>
                <CardTitle>Biografía</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{chef.bio}</p>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card>
              <CardHeader>
                <CardTitle>Experiencia y Formación</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="mb-2 font-semibold">Educación</h3>
                  <ul className="space-y-2">
                    {chef.education.map((edu, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-2 font-semibold">Especialidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {chef.expertise.map((skill, index) => (
                      <span key={index} className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-2 font-semibold">Reconocimientos</h3>
                  <ul className="space-y-2">
                    {chef.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Gallery */}
            <Card>
              <CardHeader>
                <CardTitle>Galería de Creaciones</CardTitle>
                <CardDescription>Algunas de mis especialidades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {chef.gallery.map((item) => (
                    <div key={item.id} className="overflow-hidden rounded-lg">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="aspect-video w-full object-cover transition-transform hover:scale-105"
                      />
                      <p className="mt-2 text-sm font-medium">{item.title}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Testimonials */}
            <Card>
              <CardHeader>
                <CardTitle>Testimonios</CardTitle>
                <CardDescription>Lo que dicen mis clientes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {chef.testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{testimonial.author}</span>
                      <div className="flex items-center gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{testimonial.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Services */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Servicios Ofrecidos</CardTitle>
                <CardDescription>Contrata mis servicios profesionales</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {chef.services.map((service) => (
                  <div key={service.id} className="space-y-2 rounded-lg border border-border p-4">
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-primary">{service.price}</span>
                      <span className="text-muted-foreground">{service.duration}</span>
                    </div>
                    <Button className="w-full" size="sm">
                      Contratar Servicio
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle>Contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>elena.martinez@superfood.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>+34 123 456 789</span>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Enviar Mensaje
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
