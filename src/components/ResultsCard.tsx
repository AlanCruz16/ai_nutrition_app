'use client'

import { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Button } from '@/components/ui/button'

interface NutritionData {
    calories: number
    protein: number
    carbs: number
    fat: number
}

interface ResultsCardProps {
    data: NutritionData
    description: string
    onMealLogged: () => void
}

export default function ResultsCard({
    data,
    description,
    onMealLogged,
}: ResultsCardProps) {
    const logMeal = useMutation(api.meals.logMeal)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    const handleLogMeal = async () => {
        setLoading(true)
        setError(null)
        setSuccess(false)

        try {
            await logMeal({
                description,
                calories: data.calories,
                protein: data.protein,
                carbs: data.carbs,
                fat: data.fat,
            })

            setSuccess(true)
            onMealLogged()
        } catch (err) {
            // "Unauthenticated" error comes from backend if not logged in
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError("Failed to log meal")
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="mt-4 bg-paper px-6 pt-4 pb-6 rule-double">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
                Nutritional Information
            </h3>
            <div className="mt-4 rule-bold" />
            <div className="flex items-baseline justify-between border-b-8 border-ink py-2">
                <span className="font-sans text-xl font-bold text-ink">Calories</span>
                <span className="font-mono text-3xl font-bold tabular-nums text-ink">
                    {data.calories}
                </span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-protein">Protein</span>
                <span className="label-row-value">{data.protein}g</span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-carbs">Carbs</span>
                <span className="label-row-value">{data.carbs}g</span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-fat">Fat</span>
                <span className="label-row-value">{data.fat}g</span>
            </div>
            <Button
                onClick={handleLogMeal}
                disabled={loading || success}
                className="w-full mt-4"
            >
                {success ? 'Logged!' : loading ? 'Logging...' : 'Log this Meal'}
            </Button>
            {error && <p className="mt-2 text-sm text-signal-red">{error}</p>}
        </div>
    )
}
