
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Link as LucideLink } from "lucide-react";
import Link from "next/link";

interface AlertPfuProps {
    showChart: boolean;
}

export default function AlertPfu({ showChart }: AlertPfuProps) {
    return (
        showChart && (
            <Alert className=" mb-4" variant="warning">
                <AlertTitle>Alerte concernant le PFU</AlertTitle>
                <AlertDescription>
                    <p>
                        Dans cette simulation le PFU n'est PAS pris en compte. La raison réside dans une stratégie de revenu via compte tampon avec la somme gardée.
                    </p>
                    <Link href="/depenses" target="_blank" className="flex items-center"><LucideLink className="mr-2 h-4 w-4" />Plus d'informations</Link>

                </AlertDescription>
            </Alert>
        )
    )
}