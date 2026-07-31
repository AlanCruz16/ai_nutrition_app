'use client'

import { useState } from 'react'
import ResultsCard from './ResultsCard'
import SkeletonLoader from './SkeletonLoader'
import { Button } from '@/components/ui/button'

interface NutritionData {
    calories: number
    protein: number
    carbs: number
    fat: number
}

export default function QuickLog() {
    const [description, setDescription] = useState('')
    const [nutritionData, setNutritionData] = useState<NutritionData | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleAnalyze = async () => {
        setLoading(true)
        setError(null)
        setNutritionData(null)

        try {
            const response = await fetch('/api/analyze-meal', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ description }),
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.details || 'Failed to analyze meal')
            }
            const nutrition = result.nutritionalInformation
            const formattedData = {
                calories: Math.round(nutrition.calories.estimate),
                protein: Math.round(nutrition.protein.estimate),
                carbs: Math.round(nutrition.carbohydrates.estimate),
                fat: Math.round(nutrition.fat.estimate),
            }
            setNutritionData(formattedData)
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message)
            }
        } finally {
            setLoading(false)
        }
    }

    const handleClear = () => {
        setNutritionData(null);
        setDescription('');
    }

    return (
        <div className="space-y-4">
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., A bowl of oatmeal with a scoop of protein powder, a banana, and a handful of almonds"
                className="w-full rounded-md border border-input bg-transparent p-3 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                rows={4}
            />
            <Button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full"
            >
                {loading ? 'Analyzing...' : 'Analyze Meal'}
            </Button>

            {loading && <SkeletonLoader />}
            {error && <p className="text-sm text-signal-red">{error}</p>}

            {nutritionData && !loading && (
                <ResultsCard
                    data={nutritionData}
                    description={description}
                    onMealLogged={handleClear}
                />
            )}
        </div>
    )
}
