"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatNumber } from "@/lib/utils";
import { ChartSection } from "@/components/home/ChartSection";

interface PlacementsCardProps {
    retainedAmount: number;
    setRetainedAmount: (value: number) => void;
    remainingCapital: number;
    placementRate: number;
    setPlacementRate: (value: number) => void;
    annualExpenses: number;
    setAnnualExpenses: (value: number) => void;
    pfuRate: number;
    chartData: { years: string, amountWin: number }[];
    showChart: boolean;
}

export function PlacementsCard({
    retainedAmount,
    setRetainedAmount,
    remainingCapital,
    placementRate,
    setPlacementRate,
    annualExpenses,
    setAnnualExpenses,
    pfuRate,
    chartData,
    showChart
}: PlacementsCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Placements</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="retained" className="text-xs text-muted-foreground">Capital de départ</Label>
                        <div className="relative">
                            <Input
                                id="retained"
                                type="text"
                                className="h-8 pr-8 text-xs"
                                value={formatNumber(retainedAmount.toString())}
                                onChange={(e) => {
                                    const rawValue = e.target.value
                                    const numericValue = rawValue.replace(/\D/g, '')
                                    setRetainedAmount(numericValue ? parseInt(numericValue) : 0)
                                }}
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                €
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="remaining" className="text-xs text-muted-foreground">Capital restant</Label>
                        <div className="relative">
                            <Input
                                id="remaining"
                                type="text"
                                className="h-8 pr-8 text-xs"
                                value={formatNumber(remainingCapital.toString())}
                                readOnly
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                €
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="placementRate" className="text-xs text-muted-foreground">Taux de placement annuel</Label>
                        <div className="relative">
                            <Input
                                id="placementRate"
                                type="text"
                                className="h-8 pr-8 text-xs"
                                value={Math.round(placementRate * 100)}
                                onChange={(e) => {
                                    const rawValue = e.target.value
                                    const numericValue = rawValue.replace(/\D/g, '')
                                    setPlacementRate(numericValue ? parseFloat(numericValue) / 100 : 0)
                                }}
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                %
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="exepenses" className="text-xs text-muted-foreground">Dépenses Annuelles</Label>
                        <div className="relative">
                            <Input
                                id="exepenses"
                                type="text"
                                className="h-8 pr-8 text-xs"
                                value={formatNumber(annualExpenses.toString())}
                                onChange={(e) => {
                                    const rawValue = e.target.value
                                    const numericValue = rawValue.replace(/\D/g, '')
                                    setAnnualExpenses(numericValue ? parseInt(numericValue) : 0)
                                }}
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                €
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="pfuRate" className="text-xs text-muted-foreground">Taux PFU</Label>
                        <div className="relative">
                            <Input
                                id="pfuRate"
                                type="text"
                                className="h-8 pr-8 text-xs"
                                value={pfuRate * 100}
                                readOnly
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                %
                            </span>
                        </div>
                    </div>
                </div>
                <div>
                    <ChartSection chartData={chartData} showChart={showChart} />
                </div>
            </CardContent>
        </Card>
    );
}
