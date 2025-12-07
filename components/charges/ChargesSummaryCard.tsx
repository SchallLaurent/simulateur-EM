import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatNumber } from "@/lib/utils"

interface ChargesSummaryCardProps {
    totalMensuel: number
    totalAnnuel: number
}

export function ChargesSummaryCard({ totalMensuel, totalAnnuel }: ChargesSummaryCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 justify-center h-full">
                <div className="flex justify-between items-center p-4 bg-secondary rounded-lg">
                    <span className="text-sm font-medium">Total Mensuel Estimé</span>
                    <span className="text-2xl font-bold">{formatNumber(totalMensuel.toString())} €</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/50 rounded-lg">
                    <span className="text-sm font-medium">Total Annuel Estimé</span>
                    <span className="text-xl font-bold">{formatNumber(totalAnnuel.toString())} €</span>
                </div>
            </CardContent>
        </Card>
    )
}
