"use client";
import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Filler,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

export default function Sparkline({initialData}:{initialData:any}) {
    const [data, setdata] = useState<(number | null)[]>(initialData);

    useEffect(() => {
        const id = setInterval(() => {
            const next = 145 + Math.random() * 0.1;
            setdata(prev => [...prev.slice(-80), next]);
        }, 2000);

        return () => clearInterval(id);
    }, []);

    const isUp = (data[data.length - 1] ?? 0) >= (data[0] ?? 0);
    
    //sparkline color
    const lineUpColor = "#22C55E";
    const lineDownColor = "#EF4444";
    const base = isUp ? lineUpColor : lineDownColor;

    //Fading color inside the sparkline
    const topFillerColor = `${base}40`;
    const downFillerColor = `${base}00`;

    return (
        <div className="w-full h-full">
            <Line
                data={{
                    labels: data.map((_, i) => i),
                    datasets: [
                        {
                            data,
                            borderColor: base,
                            borderWidth: 3,
                            tension: 0.4,
                            pointRadius: 0,
                            spanGaps: false,
                            fill: true,
                            backgroundColor: (ctx) => {
                                const {chart} = ctx;
                                const {ctx: c, chartArea} = chart;
                                if (!chartArea) return downFillerColor;
                                const {top, bottom} = chartArea;
                                const gradientColor = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                                gradientColor.addColorStop(0, topFillerColor);
                                gradientColor.addColorStop(1, downFillerColor);
                                return gradientColor;
                            }
                        },
                    ],
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {legend: {display: false}, tooltip: {enabled: false}, filler: {propagate: false}},
                    scales: {x: {display:true}, y: {display:true}},
                    animation: false,
                }}
            />
        </div>
    );
}