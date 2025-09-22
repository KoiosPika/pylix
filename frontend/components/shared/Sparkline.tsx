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
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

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

    return (
        <div className="w-full h-full">
            <Line
                data={{
                    labels: data.map((_, i) => i),
                    datasets: [
                        {
                            data,
                            borderColor: isUp ? "#22C55E" : "#EF4444",
                            borderWidth: 4,
                            tension: 0.4,
                            pointRadius: 0,
                            spanGaps: false,
                        },
                    ],
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {legend: {display: false}, tooltip: {enabled: false}},
                    scales: {x: {display:false}, y: {display:false}},
                    animation: false,
                }}
            />
        </div>
    );
}