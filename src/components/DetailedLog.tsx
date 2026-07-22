'use client'

import { useState } from 'react'
import ResultsCard from './ResultsCard'
import SkeletonLoader from './SkeletonLoader'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

interface NutritionData {
    calories: number
    protein: number
    carbs: number
    fat: number
}

const textareaClass =
    'w-full rounded-md border border-input bg-transparent p-3 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50'

// Recipes are loaded via Convex now
export default function DetailedLog() {
    const [batchDescription, setBatchDescription] = useState('')
    const [portionDescription, setPortionDescription] = useState('')
    const [nutritionData, setNutritionData] = useState<NutritionData | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showSaveRecipe, setShowSaveRecipe] = useState(false)
    const [recipeName, setRecipeName] = useState('')

    // Convex hooks
    const recipes = useQuery(api.recipes.getRecipes) ?? []
    const saveRecipeMutation = useMutation(api.recipes.saveRecipe)

    const handleAnalyze = async () => {
        setLoading(true)
        setError(null)
        setNutritionData(null)

        const fullDescription = `Batch: ${batchDescription}. My portion: ${portionDescription}`

        try {
            const response = await fetch('/api/analyze-meal', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ description: fullDescription }),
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

    const handleSaveRecipe = async () => {
        try {
            await saveRecipeMutation({
                name: recipeName,
                description: batchDescription,
            })
            setShowSaveRecipe(false)
            setRecipeName('')
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message)
            }
        }
    }

    const handleClear = () => {
        setNutritionData(null)
        setBatchDescription('')
        setPortionDescription('')
    }

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-ink">
                        Select a saved recipe
                    </label>
                    <Select
                        onValueChange={(value) => {
                            const selectedRecipe = recipes.find((r) => r._id === value)
                            if (selectedRecipe) {
                                setBatchDescription(selectedRecipe.description)
                            }
                        }}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="-- Select a recipe --" />
                        </SelectTrigger>
                        <SelectContent>
                            {recipes.map((recipe) => (
                                <SelectItem key={recipe._id} value={recipe._id}>
                                    {recipe.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-ink">
                        Or describe the entire batch of food you cooked
                    </label>
                    <textarea
                        value={batchDescription}
                        onChange={(e) => setBatchDescription(e.target.value)}
                        placeholder="e.g., A large pot of chili with ground beef, beans, tomatoes, and various spices"
                        className={textareaClass}
                        rows={4}
                    />
                    <Button
                        onClick={() => setShowSaveRecipe(true)}
                        variant="outline"
                        className="w-full"
                    >
                        Save as Recipe
                    </Button>
                    {showSaveRecipe && (
                        <div className="space-y-2">
                            <Input
                                type="text"
                                value={recipeName}
                                onChange={(e) => setRecipeName(e.target.value)}
                                placeholder="Recipe Name"
                            />
                            <Button onClick={handleSaveRecipe} variant="outline" className="w-full">
                                Save
                            </Button>
                        </div>
                    )}
                </div>
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-ink">
                        Describe the portion you ate
                    </label>
                    <textarea
                        value={portionDescription}
                        onChange={(e) => setPortionDescription(e.target.value)}
                        placeholder="e.g., One medium-sized bowl"
                        className={textareaClass}
                        rows={2}
                    />
                </div>
            </div>
            <Button onClick={handleAnalyze} disabled={loading} className="w-full">
                {loading ? 'Analyzing...' : 'Analyze Meal'}
            </Button>

            {error && <p className="text-sm text-signal-red">{error}</p>}

            {loading && <SkeletonLoader />}

            {nutritionData && !loading && (
                <ResultsCard
                    data={nutritionData}
                    description={`Batch: ${batchDescription}\nMy portion: ${portionDescription}`}
                    onMealLogged={handleClear}
                />
            )}
        </div>
    )
}
