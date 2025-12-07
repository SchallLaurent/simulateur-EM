import { Alert, AlertTitle, AlertDescription } from "../ui/alert";

export default function Description() {
    return (
        <Alert className="" variant="info">
            <AlertTitle>Description de la stratégie avec compte tampon</AlertTitle>
            <AlertDescription>
                <p>La stratégie est basée sur la notion de compte tampon.</p>
                <p>
                    Le compte tampon est un compte bancaire qui permet de stocker la
                    somme gardée sans toucher à la somme investie.
                </p>
                <p>Ce qui permet de garder la somme investie intacte, et de la laisser travailler sans devoir y toucher.</p>
                <p>
                    Tout en investissant la somme du compte tampon dans des actions, des obligations, des ETF, etc.
                </p>
                <p>
                    Le But est de générer un revenu constant afin de vivre correctement sans avoir besoin de toucher à la somme investie.
                </p>
            </AlertDescription>
        </Alert>
    );
}