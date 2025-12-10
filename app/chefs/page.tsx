import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, ChefHat, Award } from "lucide-react"

export default function ChefsPage() {
  const chefs = [
    {
      id: 1,
      name: "Elena Martínez",
      specialty: "Cocina Mediterránea",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/professional-female-chef-5jl5yuz6r3PdmpGw6xBPxMKe5Xg3Fn.png",
      rating: 5.0,
      reviews: 247,
      experience: "15 años",
      badge: "Chef Profesional",
    },
    {
      id: 2,
      name: "Roberto Fernández",
      specialty: "Alta Cocina Francesa",
      image: "/male-chef-portrait-professional-kitchen.jpg",
      rating: 4.9,
      reviews: 189,
      experience: "12 años",
      badge: "Chef Profesional",
    },
    {
      id: 3,
      name: "Julia Santos",
      specialty: "Repostería Artesanal",
      image: "/pastry-chef-woman-professional-portrait.jpg",
      rating: 4.8,
      reviews: 203,
      experience: "10 años",
      badge: "Chef Profesional",
    },
    {
      id: 4,
      name: "María García",
      specialty: "Cocina Italiana",
      image: "/placeholder.svg?key=1w7ty",
      rating: 4.8,
      reviews: 156,
      experience: "8 años",
      badge: "Chef Profesional",
    },
    {
      id: 5,
      name: "Carlos Ruiz",
      specialty: "Cocina Asiática Fusión",
      image: "/placeholder.svg?key=g4exb",
      rating: 4.7,
      reviews: 134,
      experience: "7 años",
      badge: "Chef Aficionado",
    },
    {
      id: 6,
      name: "Ana López",
      specialty: "Cocina Vegana",
      image: "/placeholder.svg?key=7z9q7",
      rating: 4.9,
      reviews: 178,
      experience: "9 años",
      badge: "Chef Profesional",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">Nuestros Chefs</h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Conecta con expertos culinarios profesionales y aficionados apasionados
          </p>
        </div>
      </section>

      {/* Chefs Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {chefs.map((chef) => (
              <Card key={chef.id} className="overflow-hidden text-center transition-shadow hover:shadow-lg">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 h-40 w-40 overflow-hidden rounded-full border-4 border-muted">
                    <img
                      src={chef.image || "/placeholder.svg"}
                      alt={chef.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mb-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        chef.badge === "Chef Profesional"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {chef.badge}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{chef.name}</CardTitle>
                  <CardDescription className="flex items-center justify-center gap-1">
                    <ChefHat className="h-4 w-4" />
                    {chef.specialty}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-2 flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-medium">{chef.rating}</span>
                    <span className="text-sm text-muted-foreground">({chef.reviews} reseñas)</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <Award className="h-4 w-4" />
                    <span>{chef.experience} de experiencia</span>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Link href={`/chefs/${chef.id}`} className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Ver perfil
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
