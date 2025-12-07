import { Alert, AlertTitle, AlertDescription } from "../ui/alert";

export function DescriptionCharges() {
    return (
        <Alert variant="info">
            <AlertTitle>Description des charges</AlertTitle>
            <AlertDescription>
                Cette page permet d'estimer vos charges mensuelles et annuelles en utilisant des modèles prédefinis.
                Sélectionnez une catégorie et un modèle pour ajouter une liste de dépenses types.
            </AlertDescription>
        </Alert>
    )
}