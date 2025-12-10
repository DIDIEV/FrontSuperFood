"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, Plus, Edit, Trash2, MessageSquare, Utensils, DollarSign, Star } from "lucide-react"

export default function ChefDashboard() {
  const [activeSection, setActiveSection] = useState("recipes")

  const sidebarItems = [
    { id: "recipes", label: "Mis Recetas", icon: Utensils },
    { id: "create", label: "Crear Receta", icon: Plus },
    { id: "ingredients", label: "Ingredientes", icon: ChefHat },
    { id: "services", label: "Servicios", icon: DollarSign },
    { id: "comments", label: "Comentarios", icon: MessageSquare },
  ]

  const myRecipes = [
    {
      id: 1,
      name: "Risotto de Hongos",
      status: "Publicada",
      views: 1245,
      rating: 4.8,
      comments: 23,
    },
    {
      id: 2,
      name: "Pasta Carbonara",
      status: "Publicada",
      views: 892,
      rating: 4.6,
      comments: 15,
    },
    {
      id: 3,
      name: "Tarta de Limón",
      status: "Borrador",
      views: 0,
      rating: 0,
      comments: 0,
    },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 p-4 lg:flex-row lg:p-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Panel del Chef</CardTitle>
                <CardDescription>Gestiona tu contenido</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {sidebarItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        activeSection === item.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  )
                })}
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Stats */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Recetas Publicadas</CardDescription>
                  <CardTitle className="text-3xl">12</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total de Vistas</CardDescription>
                  <CardTitle className="text-3xl">15.2k</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Valoración Media</CardDescription>
                  <CardTitle className="text-3xl flex items-center gap-1">
                    4.7
                    <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Servicios Activos</CardDescription>
                  <CardTitle className="text-3xl">3</CardTitle>
                </CardHeader>
              </Card>
            </div>

            {/* Recipes List */}
            {activeSection === "recipes" && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Mis Recetas</CardTitle>
                      <CardDescription>Gestiona tus recetas publicadas</CardDescription>
                    </div>
                    <Button onClick={() => setActiveSection("create")}>
                      <Plus className="mr-2 h-4 w-4" />
                      Nueva Receta
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {myRecipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        className="flex items-center justify-between rounded-lg border border-border p-4"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold">{recipe.name}</h3>
                          <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span>Estado: {recipe.status}</span>
                            <span>Vistas: {recipe.views}</span>
                            {recipe.rating > 0 && (
                              <span className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                {recipe.rating}
                              </span>
                            )}
                            <span>Comentarios: {recipe.comments}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-destructive bg-transparent">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Create Recipe */}
            {activeSection === "create" && (
              <Card>
                <CardHeader>
                  <CardTitle>Crear Nueva Receta</CardTitle>
                  <CardDescription>Comparte tu creatividad culinaria</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Nombre de la receta</label>
                      <input
                        type="text"
                        placeholder="Ej: Risotto de Hongos"
                        className="w-full rounded-lg border border-input bg-background px-3 py-2"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Descripción</label>
                      <textarea
                        rows={4}
                        placeholder="Describe tu receta..."
                        className="w-full rounded-lg border border-input bg-background px-3 py-2"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Tiempo de preparación</label>
                        <input
                          type="text"
                          placeholder="45 min"
                          className="w-full rounded-lg border border-input bg-background px-3 py-2"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Porciones</label>
                        <input
                          type="number"
                          placeholder="4"
                          className="w-full rounded-lg border border-input bg-background px-3 py-2"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Dificultad</label>
                        <select className="w-full rounded-lg border border-input bg-background px-3 py-2">
                          <option>Fácil</option>
                          <option>Media</option>
                          <option>Difícil</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Ingredientes</label>
                      <textarea
                        rows={6}
                        placeholder="Lista de ingredientes (uno por línea)"
                        className="w-full rounded-lg border border-input bg-background px-3 py-2"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Pasos de preparación</label>
                      <textarea
                        rows={8}
                        placeholder="Pasos detallados de la receta..."
                        className="w-full rounded-lg border border-input bg-background px-3 py-2"
                      />
                    </div>
                    <div className="flex gap-3">
                      <Button type="submit">Publicar Receta</Button>
                      <Button type="button" variant="outline">
                        Guardar como Borrador
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Services */}
            {activeSection === "services" && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Mis Servicios</CardTitle>
                      <CardDescription>Gestiona los servicios que ofreces</CardDescription>
                    </div>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Nuevo Servicio
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Cena Privada",
                        description: "Experiencia gastronómica exclusiva",
                        price: "€250-500",
                        bookings: 8,
                      },
                      {
                        name: "Clase de Cocina",
                        description: "Sesiones personalizadas de cocina",
                        price: "€150/hora",
                        bookings: 12,
                      },
                      {
                        name: "Asesoría Gastronómica",
                        description: "Consultoría para restaurantes",
                        price: "€200/hora",
                        bookings: 5,
                      },
                    ].map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-border p-4"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                          <div className="mt-2 flex gap-4 text-sm">
                            <span className="font-medium text-primary">{service.price}</span>
                            <span className="text-muted-foreground">{service.bookings} reservas</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-destructive bg-transparent">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Comments */}
            {activeSection === "comments" && (
              <Card>
                <CardHeader>
                  <CardTitle>Comentarios Recientes</CardTitle>
                  <CardDescription>Gestiona los comentarios en tus recetas</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        user: "María González",
                        recipe: "Risotto de Hongos",
                        comment: "Excelente receta! Quedó deliciosa.",
                        rating: 5,
                        date: "2025-02-15",
                      },
                      {
                        user: "Pedro Sánchez",
                        recipe: "Pasta Carbonara",
                        comment: "Muy buena explicación de los pasos.",
                        rating: 4,
                        date: "2025-02-14",
                      },
                    ].map((comment, index) => (
                      <div key={index} className="rounded-lg border border-border p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div>
                            <span className="font-medium">{comment.user}</span>
                            <span className="text-sm text-muted-foreground"> en </span>
                            <span className="text-sm font-medium">{comment.recipe}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">{comment.date}</span>
                        </div>
                        <div className="mb-2 flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < comment.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">{comment.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
