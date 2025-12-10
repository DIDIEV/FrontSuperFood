import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, Clock, Users, BookOpen, Sparkles, Award } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      icon: ChefHat,
      name: "Cena Privada en Casa",
      description:
        "Un chef profesional prepara una experiencia gastronómica completa en tu hogar. Incluye menú personalizado, compra de ingredientes premium y servicio de mesa.",
      price: "Desde €250",
      duration: "3-4 horas",
      features: ["Menú personalizado", "Ingredientes premium", "Servicio completo", "Limpieza incluida"],
    },
    {
      id: 2,
      icon: BookOpen,
      name: "Clases de Cocina",
      description:
        "Aprende técnicas culinarias profesionales en sesiones individuales o grupales. Desde cocina básica hasta alta gastronomía.",
      price: "Desde €150/hora",
      duration: "Flexible",
      features: ["Sesiones personalizadas", "Nivel adaptable", "Certificado de participación", "Recetas incluidas"],
    },
    {
      id: 3,
      icon: Users,
      name: "Eventos y Catering",
      description:
        "Servicio completo de catering para eventos corporativos, bodas y celebraciones. Menús adaptados a cualquier ocasión.",
      price: "Desde €50/persona",
      duration: "Evento completo",
      features: ["Menús a medida", "Servicio de mesa", "Decoración gastronómica", "Personal incluido"],
    },
    {
      id: 4,
      icon: Sparkles,
      name: "Asesoría Gastronómica",
      description:
        "Consultoría profesional para restaurantes y proyectos culinarios. Desarrollo de menús, optimización de costes y formación de equipos.",
      price: "Desde €200/hora",
      duration: "A convenir",
      features: ["Análisis completo", "Desarrollo de menús", "Formación de equipos", "Seguimiento continuo"],
    },
    {
      id: 5,
      icon: Award,
      name: "Experiencias Gastronómicas",
      description:
        "Tours culinarios, catas de vinos, visitas a mercados y experiencias únicas con chefs profesionales.",
      price: "Desde €100/persona",
      duration: "2-3 horas",
      features: ["Experiencias exclusivas", "Grupos reducidos", "Degustaciones incluidas", "Transporte opcional"],
    },
    {
      id: 6,
      icon: Clock,
      name: "Meal Prep Personalizado",
      description:
        "Preparación semanal de comidas saludables adaptadas a tus necesidades nutricionales y preferencias.",
      price: "Desde €180/semana",
      duration: "Semanal",
      features: ["Menú nutricional", "Comidas listas", "Envases reutilizables", "Delivery incluido"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Servicios Culinarios Profesionales
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Contrata servicios de chefs expertos para experiencias gastronómicas únicas
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.id} className="flex flex-col transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-2xl">{service.name}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 flex items-center justify-between border-y border-border py-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Precio</div>
                        <div className="font-semibold text-primary">{service.price}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Duración</div>
                        <div className="font-medium">{service.duration}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-3 text-sm font-semibold">Incluye:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Contratar Servicio</Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>

          {/* CTA Section */}
          <Card className="mt-12 bg-gradient-to-br from-muted/50 to-muted">
            <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight">¿Necesitas un servicio personalizado?</h2>
              <p className="max-w-2xl text-pretty text-muted-foreground">
                Nuestros chefs pueden crear experiencias culinarias únicas adaptadas a tus necesidades específicas
              </p>
              <Button size="lg">Contactar con un Chef</Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
