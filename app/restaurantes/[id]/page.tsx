"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Award, MapPin, Clock, Phone, Mail, Star, Globe } from "lucide-react"

export default function RestaurantDetailPage({ params }: { params: { id: string } }) {
  const [selectedImage, setSelectedImage] = useState(0)

  // Datos de ejemplo - en producción vendrían de una API
  const restaurant = {
    id: params.id,
    name: "La Table Élégante",
    category: "Francesa",
    stars: 3,
    images: [
      "/elegant-french-restaurant.png",
      "/elegant-food-photography-dark-background.jpg",
      "/gourmet-mushroom-risotto-plated-elegantly.jpg",
      "/glazed-salmon-fillet-with-vegetables-fine-dining.jpg",
    ],
    description:
      "La Table Élégante es un referente de la alta cocina francesa en Madrid. Con tres estrellas Michelin, el chef Jean-Pierre Dubois crea experiencias gastronómicas únicas utilizando técnicas clásicas francesas combinadas con ingredientes locales de la más alta calidad.",
    location: "Calle Serrano 45, Madrid Centro, 28001",
    phone: "+34 91 123 4567",
    email: "reservas@latable.com",
    website: "www.latable-elegante.com",
    hours: {
      "Martes - Sábado": "13:00 - 16:00, 20:00 - 23:00",
      Domingo: "13:00 - 16:00",
      Lunes: "Cerrado",
    },
    priceRange: "€€€€",
    chef: "Jean-Pierre Dubois",
    cuisine: ["Francesa", "Europea", "Haute Cuisine"],
    features: [
      "Reserva necesaria",
      "Código de vestimenta elegante",
      "Menú degustación disponible",
      "Carta de vinos premium",
      "Salones privados",
      "Aparcacoches",
    ],
    reviews: [
      {
        id: 1,
        author: "Carmen Rodríguez",
        rating: 5,
        date: "2025-02-10",
        text: "Una experiencia gastronómica inolvidable. Cada plato es una obra de arte. El servicio es impecable y la atención al detalle es excepcional. Sin duda, merece sus tres estrellas Michelin.",
      },
      {
        id: 2,
        author: "David Martín",
        rating: 5,
        date: "2025-01-28",
        text: "El menú degustación superó todas mis expectativas. La combinación de sabores es perfecta y la presentación es sublime. El maridaje de vinos recomendado fue excelente.",
      },
      {
        id: 3,
        author: "Isabel Torres",
        rating: 4,
        date: "2025-01-15",
        text: "Excelente restaurante con cocina de altísimo nivel. Los precios son elevados pero acordes con la calidad. Ideal para ocasiones especiales.",
      },
    ],
    rating: 4.9,
    totalReviews: 324,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Image Gallery */}
      <section className="bg-black">
        <div className="mx-auto max-w-7xl">
          <div className="aspect-[21/9] overflow-hidden">
            <img
              src={restaurant.images[selectedImage] || "/placeholder.svg"}
              alt={restaurant.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto p-4">
            {restaurant.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`h-20 w-32 shrink-0 overflow-hidden rounded border-2 ${
                  selectedImage === index ? "border-white" : "border-transparent"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Vista ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="mb-3 flex items-center gap-3">
                <Award className="h-6 w-6 text-yellow-600" />
                <span className="text-lg font-semibold">{restaurant.stars} Estrellas Michelin</span>
              </div>
              <h1 className="mb-3 text-balance text-4xl font-bold tracking-tight">{restaurant.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <span className="font-medium">{restaurant.category}</span>
                <span>•</span>
                <span>{restaurant.priceRange}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <span className="font-medium">{restaurant.rating}</span>
                  <span>({restaurant.totalReviews} reseñas)</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Acerca de {restaurant.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{restaurant.description}</p>
                <div className="mt-4">
                  <span className="text-sm font-medium">Chef Ejecutivo: </span>
                  <span className="text-sm text-muted-foreground">{restaurant.chef}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {restaurant.cuisine.map((type, index) => (
                    <span key={index} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                      {type}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Características y Servicios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {restaurant.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Reseñas de Clientes</CardTitle>
                <CardDescription>{restaurant.totalReviews} opiniones verificadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {restaurant.reviews.map((review) => (
                  <div key={review.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{review.author}</span>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
                    {review.id !== restaurant.reviews[restaurant.reviews.length - 1].id && (
                      <Separator className="!mt-6" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Info & Booking */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Información y Reservas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Location */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Ubicación</div>
                      <div className="text-sm text-muted-foreground">{restaurant.location}</div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Hours */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div className="flex-1">
                      <div className="mb-2 text-sm font-medium">Horario</div>
                      {Object.entries(restaurant.hours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{day}</span>
                          <span className="font-medium">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Contact */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{restaurant.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{restaurant.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a href={`https://${restaurant.website}`} className="text-primary hover:underline">
                      {restaurant.website}
                    </a>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    Hacer Reserva
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Ver Menú
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
