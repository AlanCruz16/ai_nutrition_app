"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

const MACRO_COLORS = ["var(--protein)", "var(--carbs)", "var(--fat)"];

export default function Profile() {
    const weeklyStats = useQuery(api.stats.getWeeklyStats);

    // Calculate totals for the Pie Chart (aggregate of the week)
    const totalMacros = weeklyStats?.reduce(
        (acc, day) => ({
            protein: acc.protein + day.protein,
            carbs: acc.carbs + day.carbs,
            fat: acc.fat + day.fat,
        }),
        { protein: 0, carbs: 0, fat: 0 }
    );

    const pieData = totalMacros
        ? [
            { name: "Protein", value: totalMacros.protein },
            { name: "Carbs", value: totalMacros.carbs },
            { name: "Fat", value: totalMacros.fat },
        ]
        : [];

    return (
        <div className="min-h-screen bg-paper p-4 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-ink transition-colors mb-4"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                </Link>
                <h1 className="text-3xl font-bold text-ink">Your Weekly Nutrition Profile</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Calendar/Daily Trend (Calories) */}
                    <Card className="rounded-none">
                        <CardHeader className="rule-double pt-4">
                            <CardTitle className="text-xl">Weekly Calorie Trend</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                {weeklyStats ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={weeklyStats}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                            <XAxis dataKey="name" stroke="var(--ink)" />
                                            <YAxis stroke="var(--ink)" />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="calories" fill="var(--ink)" name="Calories" radius={[0, 0, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-muted-foreground">Loading stats...</div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Macro Distribution */}
                    <Card className="rounded-none">
                        <CardHeader className="rule-double pt-4">
                            <CardTitle className="text-xl">Weekly Macro Dist.</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full flex items-center justify-center">
                                {weeklyStats && pieData.length > 0 && pieData.some(d => d.value > 0) ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={MACRO_COLORS[index % MACRO_COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="text-muted-foreground">No data available for this week</div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Protein Trend */}
                    <Card className="rounded-none">
                        <CardHeader className="rule-double pt-4">
                            <CardTitle className="text-xl">Weekly Protein Intake</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                {weeklyStats ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={weeklyStats}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                            <XAxis dataKey="name" stroke="var(--ink)" />
                                            <YAxis stroke="var(--ink)" />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="protein" fill="var(--protein)" name="Protein (g)" radius={[0, 0, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-muted-foreground">Loading stats...</div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Carb Trend */}
                    <Card className="rounded-none">
                        <CardHeader className="rule-double pt-4">
                            <CardTitle className="text-xl">Weekly Carb Intake</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                {weeklyStats ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={weeklyStats}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                            <XAxis dataKey="name" stroke="var(--ink)" />
                                            <YAxis stroke="var(--ink)" />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="carbs" fill="var(--carbs)" name="Carbs (g)" radius={[0, 0, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex items-center justify-center text-muted-foreground">Loading stats...</div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
}
