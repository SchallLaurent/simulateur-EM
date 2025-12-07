"use client";

import Description from "@/components/depenses/Description";
import { useEffect, useState } from "react";
import { IListDepenses } from "@/lib/types/depensePage";
import { AddExpenseModal } from "@/components/depenses/AddExpenseModal";
import { InstallationExpensesCard } from "@/components/depenses/InstallationExpensesCard";
import { PlacementsCard } from "@/components/depenses/PlacementsCard";

export default function Depenses() {
    const [showModal, setShowModal] = useState(false);
    const [listDepenses, setListDepenses] = useState<IListDepenses[]>([])
    const [totalDepenses, setTotalDepenses] = useState(0)
    const [retainedAmount, setRetainedAmount] = useState(5000000)
    const [remainingCapital, setRemainingCapital] = useState(retainedAmount)
    const [dataChart, setDataChart] = useState<{ years: string, amountWin: number }[]>([])
    const [exepenses, setExepenses] = useState(5000 * 12)
    const [placementRate, setPlacementRate] = useState(0.05)
    const pfuRate = 0.3
    const showChart = true

    useEffect(() => {
        setRemainingCapital(retainedAmount - totalDepenses)
    }, [retainedAmount, totalDepenses, exepenses, pfuRate, placementRate])

    useEffect(() => {
        populateDataChart()
    }, [remainingCapital, retainedAmount, exepenses, pfuRate, placementRate])

    const populateDataChart = () => {
        let dataChart = []
        let amountBrut = remainingCapital * placementRate
        let amountNet = amountBrut - (amountBrut * pfuRate)
        let amountWithExpenses = amountNet - exepenses
        let remainingAmount = remainingCapital + amountWithExpenses

        dataChart.push({ years: new Date().getFullYear().toString(), amountWin: remainingAmount })
        for (let i = new Date().getFullYear() + 1; i < new Date().getFullYear() + 31; i++) {
            amountBrut = remainingAmount * placementRate
            amountNet = amountBrut - (amountBrut * pfuRate)
            amountWithExpenses = amountNet - exepenses
            remainingAmount = remainingAmount + amountWithExpenses

            dataChart.push({ years: i.toString(), amountWin: remainingAmount <= 0 ? 0 : remainingAmount })
        }
        setDataChart(dataChart)
    }

    const onAddExpense = (data: IListDepenses) => {
        const newList = [...listDepenses, data]
        setListDepenses(newList)

        const newTotalDepenses = totalDepenses + data.amount
        setTotalDepenses(newTotalDepenses)
        setRemainingCapital(retainedAmount - newTotalDepenses)
    }

    const handleDelete = (index: number) => {
        const itemToDelete = listDepenses[index]
        const newList = [...listDepenses]
        newList.splice(index, 1)
        setListDepenses(newList)
        const newTotalDepenses = totalDepenses - itemToDelete.amount
        setTotalDepenses(newTotalDepenses)
        setRemainingCapital(retainedAmount - newTotalDepenses)
    }

    return (
        <>
            <main className="m-4 flex flex-col gap-4">
                <Description />
                <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <InstallationExpensesCard
                        totalDepenses={totalDepenses}
                        listDepenses={listDepenses}
                        onAddClick={() => setShowModal(true)}
                        onDelete={handleDelete}
                    />
                    <PlacementsCard
                        retainedAmount={retainedAmount}
                        setRetainedAmount={setRetainedAmount}
                        remainingCapital={remainingCapital}
                        placementRate={placementRate}
                        setPlacementRate={setPlacementRate}
                        annualExpenses={exepenses}
                        setAnnualExpenses={setExepenses}
                        pfuRate={pfuRate}
                        chartData={dataChart}
                        showChart={showChart}
                    />
                </section>
            </main>
            <AddExpenseModal open={showModal} onOpenChange={setShowModal} onAdd={onAddExpense} />
        </>
    );
}
