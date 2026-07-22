'use client'

import { useMutation } from 'convex/react'
import { Trash2 } from 'lucide-react'
import { api } from '../../convex/_generated/api'
import { Id } from '../../convex/_generated/dataModel'
import { Button } from '@/components/ui/button'

interface MealLog {
    _id: Id<"meal_logs">
    _creationTime: number
    description: string
    calories: number
    protein: number
    carbs: number
    fat: number
    // created_at is stored as number in Convex schema but we interpret _creationTime or custom field
    created_at: number
}

interface MealLogListProps {
    mealLogs: MealLog[]
}

export default function MealLogList({
    mealLogs,
}: MealLogListProps) {
    const deleteMeal = useMutation(api.meals.deleteMeal);

    const today = new Date()
    const todaysLogs = mealLogs.filter((log) => {
        // created_at in schema is number (ms)
        const logDate = new Date(log.created_at)
        return logDate.toDateString() === today.toDateString()
    })

    const handleDelete = async (id: Id<"meal_logs">) => {
        try {
            await deleteMeal({ id });
        } catch (err) {
            console.error("Failed to delete meal:", err);
        }
    }

    return (
        <div className="bg-paper px-6 pt-4 pb-6 rule-double">
            <h2 className="text-sm font-bold uppercase tracking-wide text-ink">
                Today&apos;s Meals
            </h2>
            {todaysLogs.length === 0 ? (
                <p className="mt-4 text-sm text-ink/60">You haven&apos;t logged any meals today.</p>
            ) : (
                <ul>
                    {todaysLogs.map((log) => (
                        <li key={log._id} className="flex items-start justify-between gap-4 border-b border-ink/15 py-4 last:border-b-0">
                            <div className="space-y-1">
                                <p className="font-sans font-semibold text-ink">{log.description}</p>
                                <p className="font-mono text-sm tabular-nums text-ink">
                                    {log.calories} cal
                                    <span className="text-protein"> · {log.protein}g protein</span>
                                    <span className="text-carbs"> · {log.carbs}g carbs</span>
                                    <span className="text-fat"> · {log.fat}g fat</span>
                                </p>
                                <p className="text-xs text-ink/50">
                                    Logged at: {new Date(log.created_at).toLocaleString()}
                                </p>
                            </div>
                            <Button
                                onClick={() => handleDelete(log._id)}
                                variant="ghost"
                                size="icon-lg"
                                aria-label="Delete meal"
                                className="size-11 shrink-0 text-signal-red hover:bg-signal-red/10 hover:text-signal-red"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
