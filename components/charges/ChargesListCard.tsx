import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { DataTable } from "@/components/charges/data-table/data-table"
import { columns } from "@/components/charges/data-table/columns"
import { ChargeItem } from "@/lib/types/charges"

interface ChargesListCardProps {
    userCharges: ChargeItem[]
    onDelete: (id: string) => void
    onDeleteGroup: (category: string, variation: string) => void
}

export function ChargesListCard({ userCharges, onDelete, onDeleteGroup }: ChargesListCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Détail des charges ({userCharges.length})</CardTitle>
            </CardHeader>
            <CardContent>
                <DataTable
                    columns={columns}
                    data={userCharges}
                    onDelete={onDelete}
                    onDeleteGroup={onDeleteGroup}
                />
            </CardContent>
        </Card>
    )
}
