"use client"

import { useState } from "react"
import { CalculatorSection } from "@/components/home/CalculatorSection"
import { ChartSection } from "@/components/home/ChartSection"
import { ChartData } from "@/lib/types/chartType"
import AlertPfu from "@/components/home/Alert-pfu"

export default function Home() {
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [showChart, setShowChart] = useState<boolean>(false)

  const handleChartDataUpdate = (data: ChartData[]) => {
    setChartData(data)
    setShowChart(data.length > 0)
  }

  return (
    <main className="grid grid-cols-1 md:grid-cols-4 gap-4 m-4">
      <CalculatorSection onChartDataUpdate={handleChartDataUpdate} />
      <section className="col-span-1 md:col-span-3">
        <AlertPfu showChart={showChart} />
        <ChartSection chartData={chartData} showChart={showChart} />
      </section>
    </main>
  )
}