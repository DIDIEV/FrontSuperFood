"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Star, Clock, Users, ChefHat } from "lucide-react"
import Link from "next/link"

export default function RecipeDetailPage({ params }: { params: { id: string } }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")

  // Datos de ejemplo - en producción vendrían de una API
  const recipe = {
    id: params.id,
    name: "Risotto de Hongos",
    image: "/gourmet-mushroom-risotto-plated-elegantly.jpg",
    description:
      "Un clásico risotto italiano preparado con hongos porcini y champiñones frescos, terminado con queso parmesano y trufa negra. Este plato combina la cremosidad del arroz arborio con el intenso sabor de los hongos.",
    chef: {
      name: "María García",
      id: 1,
    },
    time: "45 min",
    servings: 4,
    difficulty: "Media",
    rating: 4.8,
    reviews: 127,
    ingredients: [
      { name: "Arroz Arborio", type: "Carbohidrato", quantity: "300g" },
      { name: "Hongos Porcini", type: "Proteína", quantity: "150g" },
      { name: "Champiñones", type: "Proteína", quantity: "200g" },
      { name: "Caldo de Verduras", type: "Carbohidrato", quantity: "1 litro" },
      { name: "Vino Blanco", type: "Grasa", quantity: "100ml" },
      { name: "Queso Parmesano", type: "Proteína", quantity: "100g" },
      { name: "Mantequilla", type: "Grasa", quantity: "50g" },
      { name: "Cebolla", type: "Carbohidrato", quantity: "1 unidad" },
      { name: "Trufa Negra", type: "Grasa", quantity: "Al gusto" },
    ],
    steps: [
      "Hidrata los hongos porcini en agua tibia durante 20 minutos. Reserva el agua.",
      "Pica finamente la cebolla y sofríela en mantequilla hasta que esté transparente.",
      "Añade el arroz arborio y tuesta durante 2 minutos, removiendo constantemente.",
      "Agrega el vino blanco y deja que se evapore completamente.",
      "Incorpora el caldo caliente poco a poco, removiendo constantemente hasta que el arroz absorba el líquido.",
      "Añade los hongos cortados y continúa agregando caldo hasta que el arroz esté al dente (aproximadamente 18-20 minutos).",
      "Retira del fuego y agrega mantequilla y queso parmesano rallado. Mezcla vigorosamente.",
      "Sirve inmediatamente y decora con láminas de trufa negra y queso parmesano adicional.",
    ],
    comments: [
      {
        id: 1,
        user: "Pedro Sánchez",
        rating: 5,
        comment: "Excelente receta! El resultado fue increíble. La familia quedó encantada.",
        date: "2025-01-15",
      },
      {
        id: 2,
        user: "Laura Martínez",
        rating: 4,
        comment: "Muy buena, aunque yo usé menos mantequilla y quedó perfecta igual.",
        date: "2025-01-10",
      },
    ],
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Comment submitted:", { rating, comment })
    setRating(0)
    setComment("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-96 w-full overflow-hidden">
        <img src={recipe.image || "/placeholder.svg"} alt={recipe.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-2 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {recipe.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/90">
              <Link href={`/chefs/${recipe.chef.id}`} className="hover:text-white">
                <div className="flex items-center gap-2">
                  <ChefHat className="h-5 w-5" />
                  <span>{recipe.chef.name}</span>
                </div>
              </Link>
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{recipe.rating}</span>
                <span className="text-white/70">({recipe.reviews} reseñas)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recipe Details */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Quick Info */}
            <div className="mb-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Tiempo</div>
                  <div className="font-medium">{recipe.time}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Porciones</div>
                  <div className="font-medium">{recipe.servings} personas</div>
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Dificultad</div>
                <div className="font-medium">{recipe.difficulty}</div>
              </div>
            </div>

            {/* Description */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Descripción</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{recipe.description}</p>
              </CardContent>
            </Card>

            {/* Preparation Steps */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Pasos de Preparación</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-medium">
                        {index + 1}
                      </span>
                      <p className="leading-relaxed text-muted-foreground pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle>Comentarios y Valoraciones</CardTitle>
                <CardDescription>Comparte tu experiencia con esta receta</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Submit Comment Form */}
                <form onSubmit={handleSubmitComment} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium">Tu valoración</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="comment" className="mb-2 block text-sm font-medium">
                      Tu comentario
                    </label>
                    <Textarea
                      id="comment"
                      placeholder="Comparte tu experiencia con esta receta..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={4}
                    />
                  </div>
                  <Button type="submit">Publicar Comentario</Button>
                </form>

                <Separator />

                {/* Existing Comments */}
                <div className="space-y-6">
                  {recipe.comments.map((review) => (
                    <div key={review.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{review.user}</span>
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
                      <p className="text-sm leading-relaxed text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Ingredients */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Ingredientes</CardTitle>
                <CardDescription>Para {recipe.servings} personas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="font-medium">{ingredient.name}</div>
                        <div className="text-xs text-muted-foreground">{ingredient.type}</div>
                      </div>
                      <div className="shrink-0 text-sm text-muted-foreground">{ingredient.quantity}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
