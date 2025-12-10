import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Clock, ChefHat, Award } from "lucide-react"

export default function HomePage() {
  const popularRecipes = [
    {
      id: 1,
      name: "Risotto de Hongos",
      image: "/gourmet-mushroom-risotto-plated-elegantly.jpg",
      time: "45 min",
      rating: 4.8,
      chef: "María García",
    },
    {
      id: 2,
      name: "Salmón Glaseado",
      image: "/glazed-salmon-fillet-with-vegetables-fine-dining.jpg",
      time: "30 min",
      rating: 4.9,
      chef: "Carlos Ruiz",
    },
    {
      id: 3,
      name: "Tarta de Chocolate",
      image: "/elegant-chocolate-tart-dessert-gourmet.jpg",
      time: "60 min",
      rating: 4.7,
      chef: "Ana López",
    },
  ]

  const featuredChefs = [
    {
      id: 1,
      name: "Elena Martínez",
      specialty: "Cocina Mediterránea",
      image: "/professional-female-chef.png",
      rating: 5.0,
    },
    {
      id: 2,
      name: "Roberto Fernández",
      specialty: "Alta Cocina Francesa",
      image: "/male-chef-portrait-professional-kitchen.jpg",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Julia Santos",
      specialty: "Repostería Artesanal",
      image: "/pastry-chef-woman-professional-portrait.jpg",
      rating: 4.8,
    },
  ]

  const topRestaurants = [
    {
      id: 1,
      name: "La Table Élégante",
      category: "Francesa",
      stars: 3,
      image: "/elegant-french-restaurant.png",
    },
    {
      id: 2,
      name: "Sabores del Mar",
      category: "Mariscos",
      stars: 2,
      image: "/modern-seafood-restaurant-interior.jpg",
    },
    {
      id: 3,
      name: "Casa Mediterránea",
      category: "Mediterránea",
      stars: 1,
      image: "/mediterranean-restaurant-elegant-dining-room.jpg",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-gradient-to-br from-[oklch(0.18_0_0)] via-[oklch(0.22_0_0)] to-[oklch(0.28_0_0)]">
        <div className="absolute inset-0 bg-[url('/elegant-food-photography-dark-background.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Descubre, Cocina y Conecta con SuperFood
          </h1>
          <p className="mb-8 text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
            La plataforma gourmet que conecta chefs, recetas e ingredientes de la más alta calidad
          </p>
          <Link href="/recetas">
            <Button size="lg" className="bg-white text-black hover:bg-white/90">
              Explora SuperFood
            </Button>
          </Link>
        </div>
      </section>

      {/* Popular Recipes Section */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Recetas Populares
            </h2>
            <p className="text-pretty text-muted-foreground">
              Las creaciones culinarias más apreciadas por nuestra comunidad
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularRecipes.map((recipe) => (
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

          <div className="mt-12 text-center">
            <Link href="/recetas">
              <Button variant="secondary" size="lg">
                Ver todas las recetas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Chefs Section */}
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Chefs Destacados
            </h2>
            <p className="text-pretty text-muted-foreground">Profesionales culinarios de excelencia a tu servicio</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredChefs.map((chef) => (
              <Card key={chef.id} className="overflow-hidden text-center transition-shadow hover:shadow-lg">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full">
                    <img
                      src={chef.image || "/placeholder.svg"}
                      alt={chef.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{chef.name}</CardTitle>
                  <CardDescription className="flex items-center justify-center gap-1">
                    <ChefHat className="h-4 w-4" />
                    {chef.specialty}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-medium">{chef.rating}</span>
                    <span className="text-sm text-muted-foreground">(127 reseñas)</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/chefs/${chef.id}`} className="w-full">
                    <Button variant="outline" className="w-full bg-transparent">
                      Ver perfil
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/chefs">
              <Button variant="secondary" size="lg">
                Ver todos los chefs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Top Restaurants Section */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Restaurantes Mejor Valorados
            </h2>
            <p className="text-pretty text-muted-foreground">Experiencias gastronómicas de primer nivel</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span>{restaurant.category}</span>
                    <span className="text-muted-foreground">•</span>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4 text-yellow-600" />
                      <span>
                        {restaurant.stars} {restaurant.stars === 1 ? "Estrella" : "Estrellas"} Michelin
                      </span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Link href={`/restaurantes/${restaurant.id}`} className="w-full">
                    <Button variant="outline" className="w-full bg-transparent">
                      Ver detalles
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/restaurantes">
              <Button variant="secondary" size="lg">
                Ver todos los restaurantes
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
