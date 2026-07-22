'use client'

import { useMemo } from 'react'

import { Id } from '../../convex/_generated/dataModel'

interface MealLog {
    _id: Id<"meal_logs">
    description: string
    calories: number
    protein: number
    carbs: number
    fat: number
    created_at: number
}

interface DashboardSummaryProps {
    mealLogs: MealLog[]
}

export default function DashboardSummary({ mealLogs }: DashboardSummaryProps) {
    const today = useMemo(() => new Date(), [])

    const dailySummary = useMemo(() => {
        return mealLogs
            .filter((log) => {
                // created_at is number (ms)
                const logDate = new Date(log.created_at)
                return logDate.toDateString() === today.toDateString()
            })
            .reduce(
                (acc, log) => {
                    acc.calories += log.calories
                    acc.protein += log.protein
                    acc.carbs += log.carbs
                    acc.fat += log.fat
                    return acc
                },
                { calories: 0, protein: 0, carbs: 0, fat: 0 }
            )
    }, [mealLogs, today])

    return (
        <div className="bg-paper px-6 pt-4 pb-6 rule-double">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink">
                Today&apos;s Intake
            </h2>
            <div className="mt-4 rule-bold" />
            <div className="flex items-baseline justify-between border-b-8 border-ink py-2">
                <span className="font-sans text-xl font-bold text-ink">Calories</span>
                <span className="font-mono text-3xl font-bold tabular-nums text-ink">
                    {dailySummary.calories}
                </span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-protein">Protein</span>
                <span className="label-row-value">{dailySummary.protein}g</span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-carbs">Carbs</span>
                <span className="label-row-value">{dailySummary.carbs}g</span>
            </div>
            <div className="label-row">
                <span className="label-row-label text-fat">Fat</span>
                <span className="label-row-value">{dailySummary.fat}g</span>
            </div>
        </div>
    )
}
