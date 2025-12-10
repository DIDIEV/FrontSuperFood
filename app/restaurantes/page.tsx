"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Award, MapPin } from "lucide-react"

export default function RestaurantsPage() {
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterLocation, setFilterLocation] = useState("all")

  const restaurants = [
    {
      id: 1,
      name: "La Table Élégante",
      category: "Francesa",
      stars: 3,
      image: "/elegant-french-restaurant.png",
      location: "Madrid Centro",
      description: "Alta cocina francesa con ingredientes de temporada",
    },
    {
      id: 2,
      name: "Sabores del Mar",
      category: "Mariscos",
      stars: 2,
      image: "/modern-seafood-restaurant-interior.jpg",
      location: "Barcelona Costa",
      description: "Especialistas en pescados y mariscos frescos",
    },
    {
      id: 3,
      name: "Casa Mediterránea",
      category: "Mediterránea",
      stars: 1,
      image: "/mediterranean-restaurant-elegant-dining-room.jpg",
      location: "Valencia Centro",
      description: "Cocina mediterránea tradicional renovada",
    },
    {
      id: 4,
      name: "Trattoria Bella Vita",
      category: "Italiana",
      stars: 2,
      image: "/placeholder.svg?key=n56x8",
      location: "Madrid Norte",
      description: "Auténtica cocina italiana con recetas familiares",
    },
    {
      id: 5,
      name: "Sakura Garden",
      category: "Japonesa",
      stars: 1,
      image: "/placeholder.svg?key=dpx05",
      location: "Barcelona Eixample",
      description: "Sushi y cocina kaiseki de alta calidad",
    },
    {
      id: 6,
      name: "El Asador Real",
      category: "Carnes",
      stars: 1,
      image: "/placeholder.svg?key=1gp2m",
      location: "Sevilla Centro",
      description: "Carnes premium a la brasa",
    },
  ]

  const filteredRestaurants = restaurants.filter((r) => {
    if (filterCategory !== "all" && r.category !== filterCategory) return false
    if (filterLocation !== "all" && r.location !== filterLocation) return false
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Restaurantes de Excelencia
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Descubre los mejores restaurantes con estrellas Michelin y alta gastronomía
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="border-b border-border bg-muted/30 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            <div className="w-full sm:w-48">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las categorías</SelectItem>
                  <SelectItem value="Francesa">Francesa</SelectItem>
                  <SelectItem value="Italiana">Italiana</SelectItem>
                  <SelectItem value="Japonesa">Japonesa</SelectItem>
                  <SelectItem value="Mediterránea">Mediterránea</SelectItem>
                  <SelectItem value="Mariscos">Mariscos</SelectItem>
                  <SelectItem value="Carnes">Carnes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full sm:w-48">
              <Select value={filterLocation} onValueChange={setFilterLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Ubicación" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las zonas</SelectItem>
                  <SelectItem value="Madrid Centro">Madrid Centro</SelectItem>
                  <SelectItem value="Madrid Norte">Madrid Norte</SelectItem>
                  <SelectItem value="Barcelona Costa">Barcelona Costa</SelectItem>
                  <SelectItem value="Barcelona Eixample">Barcelona Eixample</SelectItem>
                  <SelectItem value="Valencia Centro">Valencia Centro</SelectItem>
                  <SelectItem value="Sevilla Centro">Sevilla Centro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurants Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-sm text-muted-foreground">
            Mostrando {filteredRestaurants.length} de {restaurants.length} restaurantes
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <Award className="h-5 w-5 text-yellow-600" />
                    <span className="text-sm font-medium">
                      {restaurant.stars} {restaurant.stars === 1 ? "Estrella" : "Estrellas"} Michelin
                    </span>
                  </div>
                  <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span>{restaurant.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <MapPin className="h-3 w-3" />
                      <span>{restaurant.location}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{restaurant.description}</p>
                </CardContent>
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

          {filteredRestaurants.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No se encontraron restaurantes con los filtros seleccionados</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
