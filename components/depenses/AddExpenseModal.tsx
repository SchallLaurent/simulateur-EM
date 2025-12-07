"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { formSchemaDepenses } from "@/lib/validators/zodValidators"
import { formatNumber } from "@/lib/utils";
import { IListDepenses } from "@/lib/types/depensePage";

interface AddExpenseModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAdd: (data: IListDepenses) => void;
}

export function AddExpenseModal({ open, onOpenChange, onAdd }: AddExpenseModalProps) {
    const form = useForm({
        resolver: zodResolver(formSchemaDepenses),
        mode: "onSubmit",
        defaultValues: {
            libelle: "",
            amount: 0,
        },
    })

    const handleSubmit = (data: IListDepenses) => {
        onAdd(data);
        form.reset();
        onOpenChange(false);
    }

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>, field: any) => {
        const rawValue = e.target.value
        const numericValue = rawValue.replace(/\D/g, '')
        field.onChange(numericValue ? parseInt(numericValue) : undefined)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Ajouter dépense d'installation</DialogTitle>
                    <DialogDescription>
                        Nouvelle maison, nouvelle voiture, etc.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="libelle"
                            render={({ field, fieldState }) => (
                                <FormItem>
                                    <FormLabel>Libéllé</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="text"
                                            placeholder="Maison"
                                            className="pr-8"
                                            value={field.value}
                                            onChange={(e) => { field.onChange(e.target.value) }}
                                        />
                                    </FormControl>
                                    {fieldState.error ? (
                                        <FormMessage />
                                    ) : (
                                        <FormDescription>Entrez le libéllé de votre dépense.</FormDescription>
                                    )}
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="amount"
                            render={({ field, fieldState }) => (
                                <FormItem>
                                    <FormLabel>Montant</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                type="text"
                                                placeholder="1 000 000"
                                                className="pr-8"
                                                value={field.value ? formatNumber(field.value.toString()) : ''}
                                                onChange={(e) => { handleAmountChange(e, field) }}
                                            />
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                €
                                            </span>
                                        </div>
                                    </FormControl>
                                    {fieldState.error ? (
                                        <FormMessage />
                                    ) : (
                                        <FormDescription>Entrez le montant de votre dépense en euros.</FormDescription>
                                    )}
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" >Annuler</Button>
                            </DialogClose>
                            <Button type="submit">Ajouter</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
