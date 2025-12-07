"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

interface ChartData {
    years: string
    amountWin: number
}

interface ChartSectionProps {
    chartData: ChartData[]
    showChart?: boolean
}

export function ChartSection({ chartData, showChart }: ChartSectionProps) {
    const chartConfig = {
        amountWin: {
            label: "Montant du patrimoine financier",
            color: "var(--chart-1)",
        },
    } satisfies ChartConfig

    const dataMax = Math.max(...chartData.map((i) => i.amountWin));
    const dataMin = Math.min(...chartData.map((i) => i.amountWin));

    const gradientOffset = () => {
        if (dataMax <= 0) {
            return 0
        }
        if (dataMin >= 0) {
            return 1
        }
        return dataMax / (dataMax - dataMin);
    }

    const off = gradientOffset();

    return (
        <section className={showChart ? 'col-span-1 md:col-span-3' : 'hidden'}>
            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Evolution du patrimoine financier</CardTitle>
                    <CardDescription>{new Date().getFullYear()}-{new Date().getFullYear() + 30}</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                        <LineChart
                            accessibilityLayer
                            data={chartData}
                            margin={{
                                left: 12,
                                right: 12,
                            }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="years"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                            />
                            <defs>
                                <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset={off} stopColor="var(--color-amountWin)" stopOpacity={1} />
                                    <stop offset={off} stopColor="#ef4444" stopOpacity={1} />
                                </linearGradient>
                            </defs>

                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent
                                    formatter={(value, name) => (
                                        <div className="flex flex-col gap-1">
                                            <span className="text-muted-foreground text-xs">
                                                {chartConfig.amountWin.label}
                                            </span>
                                            <span className="font-mono font-medium">
                                                {Number(value).toLocaleString('fr-FR')} €
                                            </span>
                                        </div>
                                    )}
                                />}
                            />
                            <Line
                                dataKey="amountWin"
                                type="natural"
                                stroke="url(#splitColor)"
                                strokeWidth={2}
                                dot={false}
                            />
                        </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </section>
    )
}
