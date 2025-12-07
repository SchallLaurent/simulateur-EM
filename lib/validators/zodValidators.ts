import z from "zod";

export const formSchema = z.object({
    amountWin: z.coerce.number().min(17000000, "Le montant doit être supérieur à 17 000 000 euros"),
    retainedAmount: z.coerce.number().min(1, "Le montant doit être supérieur à 1"),
})

export const formSchemaPlacementRate = z.object({
    placementRate: z.coerce.number().min(1, "Le taux doit être supérieur à 1").max(100, "Le taux doit être inférieur à 100"),
})

export const formSchemaDepenses = z.object({
    libelle: z.string().min(1, "Le libéllé est obligatoire"),
    amount: z.number().min(1, "Le montant doit être supérieur à 1"),
})