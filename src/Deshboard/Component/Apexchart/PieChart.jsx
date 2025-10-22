import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import "../Apexchart/PieChart.css";

export default function PieChart() {
  const [state] = useState({
    series: [25.6, 32.0, 23.8, 9.9, 8.7],
    options: {
      chart: {
        type: "donut",
      },
      labels: ["Direct", "Social", "Email", "Other", "Referrals"],
      colors: ["#2B3A67", "#02C39A", "#F4B400", "#F76C5E", "#00A8E8"],
      legend: {
        position: "bottom",
        fontSize: "13px",
      },
      plotOptions: {
        pie: {
          donut: {
            size: "65%",
          },
        },
      },

      // 👇 responsive fix here
      responsive: [
        {
          breakpoint: 400,
          options: {
            chart: {
              width: 340,
            },
            legend: {
              fontSize: "13px",
            },
          },
        },
      ],
    },
  });

  return (
    <div className="Chart-pipe">
      <div className="donut-chart">
        <ReactApexChart
          className="ApexChart"
          options={state.options}
          series={state.series}
          type="donut"
          height={333}
          width="100%"
        />
      </div>
    </div>
  );
}
