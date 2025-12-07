"use client"

import chargesDataRaw from "@/data/itemCharge.json"
import { ChargesData, ChargeItem } from "@/lib/types/charges"
import { useState, useMemo } from "react"
import { ChargesSummaryCard } from "@/components/charges/ChargesSummaryCard"
import { ChargesListCard } from "@/components/charges/ChargesListCard"
import { DescriptionCharges } from "@/components/charges/DescriptionCharges"
import { AddChargesCard } from "@/components/charges/AddChargesCard"

const chargesData = chargesDataRaw as ChargesData

export default function Charges() {
    const [selectedCategoryId, setSelectedCategoryId] = useState<string>("")
    const [selectedVariationId, setSelectedVariationId] = useState<string>("")
    const [userCharges, setUserCharges] = useState<ChargeItem[]>([])

    // Derived data
    const selectedCategory = useMemo(() =>
        chargesData.categories.find(c => c.id === selectedCategoryId),
        [selectedCategoryId])

    const variations = useMemo(() =>
        selectedCategory?.variations || [],
        [selectedCategory])

    const selectedVariation = useMemo(() =>
        variations.find(v => v.id === selectedVariationId),
        [variations, selectedVariationId])

    // Calculations
    const totalMensuel = userCharges.reduce((acc, item) => acc + item.montant, 0)
    const totalAnnuel = totalMensuel * 12

    // Handlers
    const handleAddVariation = () => {
        if (!selectedCategory || !selectedVariation) return

        const newItems: ChargeItem[] = selectedVariation.depenses_mensuelles.map(item => ({
            ...item,
            id: crypto.randomUUID(),
            category: selectedCategory.nom,
            variation: selectedVariation.nom
        }))

        setUserCharges(prev => [...prev, ...newItems])
    }

    const handleDeleteItem = (id: string) => {
        setUserCharges(prev => prev.filter(item => item.id !== id))
    }

    const handleDeleteGroup = (category: string, variation: string) => {
        setUserCharges(prev => prev.filter(item => !(item.category === category && item.variation === variation)))
    }

    const handleReset = () => {
        setUserCharges([])
        setSelectedCategoryId("")
        setSelectedVariationId("")
    }

    return (
        <main className="m-4 flex flex-col gap-4">
            <DescriptionCharges />
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AddChargesCard
                    categories={chargesData.categories}
                    variations={variations}
                    selectedCategoryId={selectedCategoryId}
                    onCategoryChange={(value) => {
                        setSelectedCategoryId(value)
                        setSelectedVariationId("")
                    }}
                    selectedVariationId={selectedVariationId}
                    onVariationChange={setSelectedVariationId}
                    onAdd={handleAddVariation}
                    onReset={handleReset}
                />
                <ChargesSummaryCard
                    totalMensuel={totalMensuel}
                    totalAnnuel={totalAnnuel}
                />
            </section>
            <ChargesListCard
                userCharges={userCharges}
                onDelete={handleDeleteItem}
                onDeleteGroup={handleDeleteGroup}
            />
        </main>
    )
}