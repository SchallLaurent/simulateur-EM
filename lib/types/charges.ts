export interface VariationItem {
    nom: string
    montant: number
    unite: string
    note?: string
}

export interface Variation {
    id: string
    nom: string
    exemple?: string
    surface?: number
    depenses_mensuelles: VariationItem[]
    total_mensuel: number
}

export interface Category {
    id: string
    nom: string
    description: string
    variations: Variation[]
}

export interface ChargeItem extends VariationItem {
    id: string // Unique ID for the list
    category: string
    variation: string
}

export interface ChargesData {
    categories: Category[]
    metadata: {
        version: string
        derniere_mise_a_jour: string
        devise: string
        pays: string
        notes: string
    }
}
