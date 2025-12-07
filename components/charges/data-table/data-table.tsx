"use client"

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
    RowData,
} from "@tanstack/react-table"

declare module "@tanstack/react-table" {
    interface TableMeta<TData extends RowData> {
        deleteItem?: (id: string) => void
    }
}

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Trash2 } from "lucide-react"
import { useMemo } from "react"
import { ChargeItem } from "@/lib/types/charges"
import { formatNumber } from "@/lib/utils"

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    onDelete?: (id: string) => void
    onDeleteGroup?: (category: string, variation: string) => void
}

// Helper to check if TData is ChargeItem to access specific properties for grouping
function isChargeItem(item: any): item is ChargeItem {
    return item && typeof item.category === 'string' && typeof item.variation === 'string';
}

export function DataTable<TData, TValue>({
    columns,
    data,
    onDelete,
    onDeleteGroup,
}: DataTableProps<TData, TValue>) {

    // Group data by category and variation
    const groupedData = useMemo(() => {
        const groups: Record<string, TData[]> = {};

        data.forEach(item => {
            if (isChargeItem(item)) {
                const key = `${item.category}:::${item.variation}`;
                if (!groups[key]) {
                    groups[key] = [];
                }
                groups[key].push(item);
            } else {
                // Fallback for non-ChargeItem data (shouldn't happen given strict usage but good for safety)
                const key = "Autres";
                if (!groups[key]) groups[key] = [];
                groups[key].push(item);
            }
        });

        return groups;
    }, [data]);

    // Create a helper to render a table for a specific subset of data
    const SubTable = ({ groupData }: { groupData: TData[] }) => {
        const table = useReactTable({
            data: groupData,
            columns,
            getCoreRowModel: getCoreRowModel(),
            meta: {
                deleteItem: onDelete,
            },
        })

        return (
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    // Hide the "Category / Variation" column in sub-tables as it's redundant
                                    if (header.id === "category_variation") return null;

                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                data-state={row.getIsSelected() && "selected"}
                            >
                                {row.getVisibleCells().map((cell) => {
                                    if (cell.column.id === "category_variation") return null;
                                    return (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        )
    }

    if (data.length === 0) {
        return (
            <div className="rounded-md border p-8 text-center text-muted-foreground">
                Aucune charge ajoutée.
            </div>
        )
    }

    return (
        <Accordion type="multiple" className="w-full space-y-4">
            {Object.entries(groupedData).map(([key, items]) => {
                const [category, variation] = key.split(":::");
                const isGroup = category && variation;

                const totalAmount = items.reduce((sum, item) => {
                    return sum + (isChargeItem(item) ? item.montant : 0);
                }, 0);

                const groupTitle = isGroup ? (
                    <div className="flex items-center gap-4 w-full pr-4">
                        <span className="flex items-center gap-2">
                            <span className="font-bold text-lg">{category}</span>
                            <span className="text-muted-foreground">- {variation}</span>
                            <span className="ml-2 text-xs bg-secondary px-2 py-1 rounded-full">
                                {items.length} éléments
                            </span>
                        </span>
                        <div className="flex-1" />
                        <span className="font-bold text-lg">
                            {formatNumber(totalAmount.toString())} €
                        </span>
                    </div>
                ) : (
                    <span>Autres charges</span>
                );

                return (
                    <AccordionItem key={key} value={key} className="border px-4 rounded-lg">
                        <div className="flex items-center justify-between w-full">
                            <AccordionTrigger className="hover:no-underline flex-1 py-4">
                                {groupTitle}
                            </AccordionTrigger>
                            {isGroup && onDeleteGroup && (
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="ml-2 hover:bg-destructive/10 hover:text-destructive"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteGroup(category, variation);
                                    }}
                                    title="Supprimer tout le groupe"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                        <AccordionContent>
                            <SubTable groupData={items} />
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
        </Accordion>
    )
}
