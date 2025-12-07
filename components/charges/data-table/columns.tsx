"use client"

import { Button } from "@/components/ui/button"
import { ChargeItem } from "@/lib/types/charges"
import { formatNumber } from "@/lib/utils"
import { ColumnDef } from "@tanstack/react-table"
import { Trash2 } from "lucide-react"

export const columns: ColumnDef<ChargeItem>[] = [
    {
        id: "category_variation",
        header: "Catégorie / Modèle",
        cell: ({ row }) => {
            return (
                <div className="flex flex-col">
                    <span className="font-medium">{row.original.category}</span>
                    <span className="text-xs text-muted-foreground">{row.original.variation}</span>
                </div>
            )
        },
    },
    {
        accessorKey: "nom",
        header: "Libellé",
    },
    {
        accessorKey: "note",
        header: "Note",
        cell: ({ row }) => {
            const note = row.getValue("note") as string
            if (!note) return <span className="text-muted-foreground text-xs italic">-</span>
            return <span className="text-muted-foreground text-xs italic">{note}</span>
        },
    },
    {
        accessorKey: "montant",
        header: () => <div className="text-right">Montant</div>,
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("montant"))
            const formatted = formatNumber(amount.toString())
            const unite = row.original.unite

            return <div className="text-right font-medium whitespace-nowrap">{formatted} {unite}</div>
        },
    },
    {
        id: "actions",
        cell: ({ table, row }) => {
            return (
                <Button
                    variant="destructive"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => table.options.meta?.deleteItem?.(row.original.id)}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            )
        },
    },
]
