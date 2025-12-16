import React from "react";
import ReactApexChart from "react-apexcharts";

const ServiceStatsChart = () => {
  const topRatedServices = [
    { id: 2, title: "Remont xolodilnika", rating: 5.0 },
    { id: 11, title: "REmont aion s max", rating: 5.0 },
    { id: 16, title: "Опытный сантехник — быстро и надёжно", rating: 5.0 },
  ];

  const categoryChartOptions = {
    chart: {
      type: "bar" as const,
      toolbar: {
        show: false,
      },
      foreColor: "#333",
    },
    title: {
      text: "Популярные категории услуг",
      align: "left" as const,
      style: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#1e293b", // slate-800
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "60%",
        distributed: true,
      },
    },
    //   dataLabels: {
    //     enabled: true,
    //     style: {
    //       fontSize: "14px",
    //       fontWeight: "bold",
    //       colors: ["#10b981"],
    //     },
    //     background: {
    //       enabled: true,
    //       foreColor: "#ff",
    //       borderRadius: 4,
    //       padding: 6,
    //       opacity: 0.9,
    //     },
    //   },
    xaxis: {
      categories: topRatedServices.map((item) => item.title),
      labels: {
        rotate: -10,
        style: {
          fontSize: "14px",
        },
      },
      //   axisBorder: {
      //     show: false,
      //   },
      axisTicks: {
        show: true,
      },
    },
    yaxis: {
      labels: {
        style: {
          fontSize: "14px",
        },
      },
    },
    colors: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
    grid: {
      borderColor: "#e5e7eb", // Tailwind gray-200
      strokeDashArray: 4,
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number | string) => `${val} services`,
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: {
            bar: {
              horizontal: true,
            },
          },
          xaxis: {
            labels: {
              rotate: 1,
            },
          },
        },
      },
    ],
  };

  const categoryChartSeries = [
    {
      name: "Services Count",
      data: topRatedServices.map((item) => item.rating),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: "40px" }}>
        <ReactApexChart
          options={categoryChartOptions}
          series={categoryChartSeries}
          type="bar"
          height={350}
        />
      </div>
      <div></div>
    </div>
  );
};

export default ServiceStatsChart;
