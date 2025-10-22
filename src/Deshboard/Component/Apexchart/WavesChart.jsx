import React from "react";
import ReactApexChart from "react-apexcharts";
import "./PieChart.css";

export default function WavesChart() {
  const state = {
    series: [
      {
        name: "Orders",
        type: "line",
        data: [40, 60, 55, 70, 60, 50, 45, 50, 70, 55, 60, 65],
      },
      {
        name: "Earnings",
        type: "column",
        data: [90, 70, 80, 110, 80, 85, 55, 30, 95, 45, 85, 50],
      },
      {
        name: "Refunds",
        type: "line",
        data: [10, 8, 12, 18, 14, 10, 6, 30, 12, 20, 10, 15],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        stacked: false,
        toolbar: { show: false },
      },
      stroke: {
        width: [2, 0, 2],
        dashArray: [0, 0, 7],
        // curve: "smooth",
      },
      plotOptions: {
        bar: {
          columnWidth: "35%",
          borderRadius: 0,
        },
      },
      fill: {
        opacity: [0.9, 0.9, 1],
        gradient: {
          shade: "light",
          type: "vertical",
          opacityFrom: 0.85,
          opacityTo: 0.55,
        },
      },
      colors: ["#405189", "#0AB39C", "#FF5733"],
      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      markers: {
        // size: 5,
        strokeWidth: 2,
        hover: { size: 4 },
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        labels: { style: { colors: "#6B7280" } },
      },
      yaxis: {
        min: 0,
        max: 120,
        tickAmount: 6,
        labels: { style: { colors: "#6B7280" } },
        //   title: { text: "Values", style: { color: "#374151" } },
      },
      legend: {
        position: "bottom",
        horizontalAlign: "center",
        fontSize: "13px",
        labels: { colors: "#374151" },
      },
      grid: {
        borderColor: "#E5E7EB",
        strokeDashArray: 4,
      },
      tooltip: {
        shared: true,
        intersect: false,
      },
    },
  };

  return (
    <div className="WavesChart">
      <ReactApexChart
        options={state.options}
        series={state.series}
        type="line"
        height={365}
      />
    </div>
  );
}
