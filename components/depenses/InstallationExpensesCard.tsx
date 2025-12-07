"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { IListDepenses } from "@/lib/types/depensePage";
import { DataTable } from "@/components/depenses/dataTable/data-table";
import { columns } from "@/components/depenses/dataTable/columns";

interface InstallationExpensesCardProps {
    totalDepenses: number;
    listDepenses: IListDepenses[];
    onAddClick: () => void;
    onDelete: (index: number) => void;
}

export function InstallationExpensesCard({
    totalDepenses,
    listDepenses,
    onAddClick,
    onDelete
}: InstallationExpensesCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Dépenses d'installation</CardTitle>
                <Button onClick={onAddClick}>Ajouter</Button>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={listDepenses} onDelete={onDelete} />
                <div className="flex items-center justify-end space-x-2 py-4">
                    <span className="text-muted-foreground text-xs">
                        Total : {formatNumber(totalDepenses.toString())} €
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
