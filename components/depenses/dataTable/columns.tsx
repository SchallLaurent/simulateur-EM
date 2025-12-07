"use client"

import { Button } from "@/components/ui/button"
import { IListDepenses } from "@/lib/types/depensePage"
import { formatNumber } from "@/lib/utils"
import { ColumnDef } from "@tanstack/react-table"
import { Trash2 } from "lucide-react"

export const columns: ColumnDef<IListDepenses>[] = [
    {
        accessorKey: "libelle",
        header: "Libéllé",
    },
    {
        accessorKey: "amount",
        header: "Montant",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"))
            const formatted = formatNumber(amount.toString())

            return <div className=" font-medium">{formatted} €</div>
        },
    },
    {
        id: "actions",
        cell: ({ table, row }) => {
            return (
                <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => table.options.meta?.onDelete?.(row.index)}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            )
        },
    },
]