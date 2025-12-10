import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function IngredientsPage() {
  const ingredients = [
    {
      id: 1,
      name: "Salmón Noruego",
      type: "Proteína",
      image: "/placeholder.svg?key=z4puj",
      description: "Pescado fresco de aguas frías",
      color: "bg-red-100 text-red-700 border-red-300",
    },
    {
      id: 2,
      name: "Arroz Arborio",
      type: "Carbohidrato",
      image: "/placeholder.svg?key=xvmjr",
      description: "Ideal para risottos cremosos",
      color: "bg-amber-100 text-amber-700 border-amber-300",
    },
    {
      id: 3,
      name: "Aceite de Oliva Extra Virgen",
      type: "Grasa",
      image: "/premium-olive-oil-bottles.jpg",
      description: "Primera presión en frío",
      color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    {
      id: 4,
      name: "Pechuga de Pollo",
      type: "Proteína",
      image: "/placeholder.svg?key=qs9qc",
      description: "Carne blanca magra y versátil",
      color: "bg-red-100 text-red-700 border-red-300",
    },
    {
      id: 5,
      name: "Quinoa",
      type: "Carbohidrato",
      image: "/placeholder.svg?key=1p8o9",
      description: "Superalimento con proteínas completas",
      color: "bg-amber-100 text-amber-700 border-amber-300",
    },
    {
      id: 6,
      name: "Aguacate Hass",
      type: "Grasa",
      image: "/placeholder.svg?key=i0m08",
      description: "Rico en grasas saludables",
      color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    {
      id: 7,
      name: "Trufa Negra",
      type: "Grasa",
      image: "/placeholder.svg?key=s2z2m",
      description: "Hongo gourmet aromático",
      color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    {
      id: 8,
      name: "Queso Parmesano",
      type: "Proteína",
      image: "/placeholder.svg?key=ghkpl",
      description: "Queso italiano curado",
      color: "bg-red-100 text-red-700 border-red-300",
    },
    {
      id: 9,
      name: "Pasta Italiana",
      type: "Carbohidrato",
      image: "/placeholder.svg?key=9jl7l",
      description: "Pasta de trigo durum",
      color: "bg-amber-100 text-amber-700 border-amber-300",
    },
  ]

  const typeColors: Record<string, string> = {
    Proteína: "bg-red-100 text-red-700 border-red-300",
    Carbohidrato: "bg-amber-100 text-amber-700 border-amber-300",
    Grasa: "bg-yellow-100 text-yellow-700 border-yellow-300",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[oklch(0.20_0_0)] to-[oklch(0.28_0_0)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ingredientes de Calidad
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-white/80">
            Descubre los mejores ingredientes organizados por tipo nutricional para tus recetas
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="border-b border-border bg-muted/30 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
              Todos
            </Badge>
            <Badge variant="outline" className={`cursor-pointer hover:bg-red-100 ${typeColors["Proteína"]}`}>
              Proteínas
            </Badge>
            <Badge variant="outline" className={`cursor-pointer hover:bg-amber-100 ${typeColors["Carbohidrato"]}`}>
              Carbohidratos
            </Badge>
            <Badge variant="outline" className={`cursor-pointer hover:bg-yellow-100 ${typeColors["Grasa"]}`}>
              Grasas
            </Badge>
          </div>
        </div>
      </section>

      {/* Ingredients Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ingredients.map((ingredient) => (
              <Card key={ingredient.id} className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={ingredient.image || "/placeholder.svg"}
                    alt={ingredient.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="mb-2">
                    <Badge variant="outline" className={typeColors[ingredient.type]}>
                      {ingredient.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{ingredient.name}</CardTitle>
                  <CardDescription className="text-sm">{ingredient.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
