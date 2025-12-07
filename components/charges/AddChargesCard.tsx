import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, RotateCcw } from "lucide-react"
import { Category, Variation } from "@/lib/types/charges"

interface AddChargesCardProps {
    categories: Category[]
    variations: Variation[]
    selectedCategoryId: string
    onCategoryChange: (value: string) => void
    selectedVariationId: string
    onVariationChange: (value: string) => void
    onAdd: () => void
    onReset: () => void
}

export function AddChargesCard({
    categories,
    variations,
    selectedCategoryId,
    onCategoryChange,
    selectedVariationId,
    onVariationChange,
    onAdd,
    onReset
}: AddChargesCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>Ajouter des charges</CardTitle>
                <Button variant="ghost" size="icon" onClick={onReset} title="Réinitialiser la simulation">
                    <RotateCcw className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="category">Catégorie</Label>
                    <Select
                        value={selectedCategoryId}
                        onValueChange={onCategoryChange}
                    >
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Sélectionner une catégorie" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map(cat => (
                                <SelectItem key={cat.id} value={cat.id}>{cat.nom}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="variation">Modèle</Label>
                    <Select
                        value={selectedVariationId}
                        onValueChange={onVariationChange}
                        disabled={!selectedCategoryId}
                    >
                        <SelectTrigger id="variation">
                            <SelectValue placeholder="Sélectionner un modèle" />
                        </SelectTrigger>
                        <SelectContent>
                            {variations.map(variable => (
                                <SelectItem key={variable.id} value={variable.id}>
                                    {variable.nom} {variable.surface ? `(${variable.surface}m²)` : ''}
                                    {variable.exemple ? ` - Ex: ${variable.exemple}` : ''}
                                    {` - Env. ${variable.total_mensuel}€/mois`}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <Button
                    onClick={onAdd}
                    disabled={!selectedVariationId}
                    className="w-full mt-2"
                >
                    <Plus className="mr-2 h-4 w-4" /> Ajouter les dépenses
                </Button>
            </CardContent>
        </Card>
    )
}
