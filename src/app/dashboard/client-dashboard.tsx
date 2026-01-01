"use client";

import { Button } from "@/components/ui/button";
import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { hashToHue } from "@/utils/hue-to-hash";
import NavBar from "@/components/ui/nav-bar";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

interface iClientDashboard {
    data?: Map<string, number>;
    friendKey?: string;
}

const ClientDashboard: React.FC<iClientDashboard> = ({
    data,
    friendKey,
}: iClientDashboard) => {
    if (!data) {
        return (
            <div className="p-10 flex flex-col">
                <div className="flex flex-row justify-between">
                    <div className="flex gap-2">
                        <NavBar text={"Dashboard"} />
                    </div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="p-10 flex flex-col">
                        Rate Limit Hit Please Wait
                    </div>
                </div>
            </div>
        );
    }

    const row = { kudos: "Kudos Given", ...Object.fromEntries(data) };
    const chartData = [row];

    const entries = Array.from(data.entries()).sort(([, a], [, b]) => b - a);

    const chartConfig = Object.fromEntries(
        entries.map(([name]) => [
            name,
            { label: name, color: `hsl(${hashToHue(name)} 70% 50%)` },
        ])
    ) satisfies ChartConfig;

    return (
        <div className="p-10 flex flex-col">
            <NavBar text={"Dashboard"} />
            <div className="flex flex-col items-center">
                <ChartContainer
                    config={chartConfig}
                    className="max-h-64 min-w-full"
                >
                    <BarChart
                        accessibilityLayer
                        data={chartData}
                        layout="vertical"
                    >
                        <CartesianGrid horizontal={false} />
                        <XAxis
                            type="number"
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            type="category"
                            dataKey="kudos"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <ChartLegend
                            content={<ChartLegendContent />}
                            className="flex flex-wrap gap-x-4 gap-y-2"
                        />
                        {entries.map(([name]) => (
                            <Bar
                                key={name}
                                dataKey={name}
                                fill={`var(--color-${name})`}
                                radius={4}
                            />
                        ))}
                    </BarChart>
                </ChartContainer>
                {friendKey ? (
                    <Card className="w-full max-w-sm p-4 mt-4">
                        <CardTitle>Kompare Kudos</CardTitle>
                        <CardDescription>
                            Paired to: {friendKey}
                        </CardDescription>
                    </Card>
                ) : null}
            </div>
        </div>
    );
};

export default ClientDashboard;
