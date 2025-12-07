"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { formatNumber } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { formSchema, formSchemaPlacementRate } from "@/lib/validators/zodValidators"
import { RotateCcw } from "lucide-react"

interface ChartData {
    years: string
    amountWin: number
}

interface CalculatorSectionProps {
    onChartDataUpdate: (data: ChartData[]) => void
}

export function CalculatorSection({ onChartDataUpdate }: CalculatorSectionProps) {
    const [amountWin, setAmountWin] = useState<number | null>(null)
    const [retainedAmount, setRetainedAmount] = useState<number | null>(null)
    const [investedAmount, setInvestedAmount] = useState<number | null>(null)
    const [netAmount, setNetAmount] = useState<number | null>(null)
    const [showButtonCalculate, setShowButtonCalculate] = useState<boolean>(false)
    const [showButtonCalculateNetAmount, setShowButtonCalculateNetAmount] = useState<boolean>(false)
    const [showDescription, setShowDescription] = useState<boolean>(true)
    const [pfuAmount, setPfuAmount] = useState<number | null>(null)
    const PFURate = 0

    const formCalculateInvestedAmount = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            amountWin: amountWin,
            retainedAmount: retainedAmount,
        },
    })

    const formCalculateNetAmount = useForm({
        resolver: zodResolver(formSchemaPlacementRate),
    })

    const onSubmit = (data: any) => {
        setShowButtonCalculate(true)
        setInvestedAmount(data.amountWin - data.retainedAmount)
    }

    const onSubmitCalculateNetAmount = (data: any) => {
        setShowButtonCalculateNetAmount(true)
        setShowDescription(false)
        setNetAmount(((data.placementRate / 100) * investedAmount!) - ((data.placementRate / 100) * investedAmount!) * PFURate)
        setPfuAmount(((data.placementRate / 100) * investedAmount!) * PFURate)
        populateChartData(data.placementRate)
    }

    const populateChartData = (rate: number) => {
        const data = []
        let amountWithInvested = investedAmount!
        const currentYear = new Date().getFullYear()

        for (let i = currentYear; i <= currentYear + 30; i++) {
            amountWithInvested += amountWithInvested * (rate / 100)
            data.push({ years: i.toString(), amountWin: amountWithInvested <= 0 ? 0 : amountWithInvested })
        }

        onChartDataUpdate(data)
    }

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>, field: any) => {
        const rawValue = e.target.value
        const numericValue = rawValue.replace(/\D/g, '')
        field.onChange(numericValue ? parseInt(numericValue) : undefined)
    }

    const handleReset = () => {
        setAmountWin(null)
        setRetainedAmount(null)
        setInvestedAmount(null)
        setShowDescription(true)
        setNetAmount(null)
        setPfuAmount(null)
        setShowButtonCalculate(false)
        setShowButtonCalculateNetAmount(false)
        onChartDataUpdate([])
        formCalculateInvestedAmount.reset()
        formCalculateNetAmount.reset()
    }

    return (
        <section>
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <CardTitle className="mb-2">Calculateur Rente Annuelle & Net Annuel</CardTitle>
                            <CardDescription>Simuler les rentes annuelles et les revenus net annuels en fonction de vos gains</CardDescription>
                        </div>
                        {(showButtonCalculate || showButtonCalculateNetAmount) && (
                            <Button variant="outline" size="icon" onClick={handleReset}>
                                <RotateCcw />
                            </Button>
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    <Form {...formCalculateInvestedAmount}>
                        <form onSubmit={formCalculateInvestedAmount.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={formCalculateInvestedAmount.control}
                                name="amountWin"
                                render={({ field, fieldState }) => (
                                    <FormItem>
                                        <FormLabel>Montant gagné</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input
                                                    disabled={showButtonCalculate}
                                                    type="text"
                                                    placeholder="17 000 000"
                                                    className="pr-8"
                                                    value={field.value ? formatNumber(field.value.toString()) : ''}
                                                    onChange={(e) => { handleAmountChange(e, field); setAmountWin(Number(e.target.value.replace(/\D/g, ''))) }}
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                    €
                                                </span>
                                            </div>
                                        </FormControl>
                                        {!fieldState.error && amountWin === null && (
                                            <FormDescription>Entrez le montant de votre gain en euros.</FormDescription>
                                        )}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={formCalculateInvestedAmount.control}
                                name="retainedAmount"
                                render={({ field, fieldState }) => (
                                    <FormItem>
                                        <FormLabel>Montant compte tampon</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input
                                                    disabled={showButtonCalculate}
                                                    type="text"
                                                    placeholder="5 000 000"
                                                    className="pr-8"
                                                    value={field.value ? formatNumber(field.value.toString()) : ''}
                                                    onChange={(e) => { handleAmountChange(e, field); setRetainedAmount(Number(e.target.value.replace(/\D/g, ''))) }}
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                    €
                                                </span>
                                            </div>
                                        </FormControl>
                                        {!fieldState.error && retainedAmount === null && (
                                            <FormDescription>Montant gardée pour générer du revenu.</FormDescription>
                                        )}
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className={`flex justify-center ${showButtonCalculate ? 'hidden' : ''}`}>
                                <Button type="submit" disabled={!formCalculateInvestedAmount.formState.isValid}>Calculer la somme placée</Button>
                            </div>
                        </form>
                    </Form>
                    {investedAmount !== null && (
                        <>
                            <div className="mt-4 space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Somme placée</label>
                                <div className="relative">
                                    <Input
                                        type="text"
                                        readOnly
                                        disabled
                                        className="pr-8 mb-4"
                                        value={formatNumber(investedAmount.toString())}
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        €
                                    </span>
                                </div>
                            </div>
                            <Form {...formCalculateNetAmount}>
                                <form onSubmit={formCalculateNetAmount.handleSubmit(onSubmitCalculateNetAmount)} className="space-y-4">
                                    <FormField
                                        control={formCalculateNetAmount.control}
                                        name="placementRate"
                                        render={({ field, fieldState }) => (
                                            <FormItem>
                                                <FormLabel>Taux de placement</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Input
                                                            disabled={showButtonCalculateNetAmount}
                                                            type="number"
                                                            placeholder="1"
                                                            className="pr-8"
                                                            value={field.value ? String(field.value) : ''}
                                                            onChange={field.onChange} />
                                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                            %
                                                        </span>
                                                    </div>
                                                </FormControl>
                                                {!fieldState.error && showDescription && (
                                                    <FormDescription>Entrez le taux de placement en pourcentage.</FormDescription>
                                                )}
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    <div className={`flex justify-center mt-4 ${showButtonCalculateNetAmount ? 'hidden' : ''}`}>
                                        <Button type="submit" disabled={!formCalculateInvestedAmount.formState.isValid}>Calculer les rentes annuelles</Button>
                                    </div>
                                </form>
                            </Form>
                            {netAmount !== null && (
                                <>
                                    <div className="mt-4 space-y-2">
                                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Montant PFU</label>
                                        <div className="relative">
                                            <Input
                                                type="text"
                                                readOnly
                                                disabled
                                                className="pr-8 mb-4"
                                                value={formatNumber(pfuAmount!.toString())} />
                                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                                €
                                            </span>
                                        </div>
                                    </div>
                                    <Alert className="mt-4 mb-4" variant="success">
                                        <AlertTitle>Montant Net Annuel année 1</AlertTitle>
                                        <AlertDescription>
                                            {formatNumber(netAmount.toString()) + " €"}
                                        </AlertDescription>
                                    </Alert>
                                </>
                            )}
                        </>
                    )}
                </CardContent>
            </Card>
        </section>
    )
}
