"use client";
import React from "react";
import {Bar} from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type BarChartProps = {
    title: string;
    labels: string[];
    values: number[];
    colors: string[];
    borderColors: string[];
    hovercolors: string[];
};

const BarChart = ({title, labels, values, colors, borderColors, hovercolors} :BarChartProps) => {
    const data = {
        labels,
        datasets: [{
            label: title,
            data: values,
            backgroundColor: colors,
            borderColors,
            hoverBackgroundColor: hovercolors,
            borderWidth:1
        }]
    };

    return(
        <Bar data={data}/>
    );
};

export default BarChart;