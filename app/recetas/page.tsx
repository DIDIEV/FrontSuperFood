import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Clock } from "lucide-react"

export default function RecipesPage() {
  const recipes = [
    {
      id: 1,
      name: "Risotto de Hongos",
      image: "/gourmet-mushroom-risotto-plated-elegantly.jpg",
      time: "45 min",
      rating: 4.8,
      chef: "María García",
      difficulty: "Media",
    },
    {
      id: 2,
      name: "Salmón Glaseado",
      image: "/glazed-salmon-fillet-with-vegetables-fine-dining.jpg",
      time: "30 min",
      rating: 4.9,
      chef: "Carlos Ruiz",
      difficulty: "Fácil",
    },
    {
      id: 3,
      name: "Tarta de Chocolate",
      image: "/elegant-chocolate-tart-dessert-gourmet.jpg",
      time: "60 min",
      rating: 4.7,
      chef: "Ana López",
      difficulty: "Media",
    },
    {
      id: 4,
      name: "Pasta Carbonara",
      image: "/pasta-carbonara-gourmet.jpg",
      time: "25 min",
      rating: 4.6,
      chef: "Giuseppe Romano",
      difficulty: "Fácil",
    },
    {
      id: 5,
      name: "Filete Wellington",
      image: "/beef-wellington-elegant.jpg",
      time: "90 min",
      rating: 4.9,
      chef: "Roberto Fernández",
      difficulty: "Difícil",
    },
    {
      id: 6,
      name: "Crème Brûlée",
      image: "/creme-brulee-dessert.jpg",
      time: "40 min",
      rating: 4.8,
      chef: "Julia Santos",
      difficulty: "Media",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Explora Nuestras Recetas
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Descubre creaciones culinarias de chefs profesionales y aficionados de todo el mundo
          </p>
        </div>
      </section>

      {/* Recipes Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <Card key={recipe.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{recipe.name}</CardTitle>
                  <CardDescription>por {recipe.chef}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{recipe.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-medium">{recipe.rating}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium">
                      {recipe.difficulty}
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/recetas/${recipe.id}`} className="w-full">
                    <Button variant="outline" className="w-full bg-transparent">
                      Ver más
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
