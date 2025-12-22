import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"

const data = [
    { name: "00:00", total: 3, resolved: 3 },
    { name: "04:00", total: 3, resolved: 3 },
    { name: "08:00", total: 8, resolved: 7 },
    { name: "12:00", total: 13, resolved: 11 },
    { name: "16:00", total: 15, resolved: 14 },
    { name: "20:00", total: 9, resolved: 9 },
    { name: "24:00", total: 4, resolved: 4 },
]

export function PerformanceChart() {
    return (
        <Card className="col-span-4 bg-zinc-950 border-zinc-800">
            <CardHeader>
                <CardTitle className="text-white">Incident Volume</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data}>
                        <XAxis
                            dataKey="name"
                            stroke="#71717a"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#71717a"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{
                                backgroundColor: '#18181b',
                                border: '1px solid #27272a',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                        />
                        <Legend
                            wrapperStyle={{ paddingTop: '20px' }}
                            iconType="square"
                        />
                        <Bar
                            dataKey="total"
                            fill="#3b82f6"
                            radius={[4, 4, 0, 0]}
                            name="Total Incidents"
                        />
                        <Bar
                            dataKey="resolved"
                            fill="#f97316"
                            radius={[4, 4, 0, 0]}
                            name="Resolved"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
