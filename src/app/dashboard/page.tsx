'use client'

import { useState } from 'react'
import QuickLog from '@/components/QuickLog'
import DetailedLog from '@/components/DetailedLog'
import MealLogList from '@/components/MealLogList'
import DashboardSummary from '@/components/DashboardSummary'
import UserNav from '@/components/UserNav'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useQuery } from 'convex/react'
import { api } from '../../../convex/_generated/api'
import { useUser } from '@clerk/nextjs'

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('quick')

    // Convex automatically handles loading/auth states
    const mealLogs = useQuery(api.meals.getMeals)
    const { isLoaded, isSignedIn } = useUser();

    // While loading auth or data, show loading state
    if (!isLoaded || mealLogs === undefined) {
        return <div className="p-12 text-center font-mono text-ink/70">Loading...</div>
    }

    if (!isSignedIn) {
        // Middleware should handle this, but safe fallback
        return <div>Please log in</div>
    }

    return (
        <div className="relative flex flex-col items-center min-h-screen bg-paper py-12">
            <UserNav />
            <div className="w-full max-w-2xl space-y-8">
                <DashboardSummary mealLogs={mealLogs} />
                <div>
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                        <TabsList variant="line" className="mb-4 w-full justify-center border-b border-ink/15">
                            <TabsTrigger value="quick">Quick Log</TabsTrigger>
                            <TabsTrigger value="detailed">Detailed Log</TabsTrigger>
                        </TabsList>
                        <TabsContent value="quick">
                            <QuickLog />
                        </TabsContent>
                        <TabsContent value="detailed">
                            <DetailedLog />
                        </TabsContent>
                    </Tabs>
                </div>
                <MealLogList mealLogs={mealLogs} />
            </div>
        </div>
    )
}
