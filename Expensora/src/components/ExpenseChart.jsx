import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function ExpenseChart({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#4CAF50", "#F44336"],
        datalabels: {
          color:"white",
          font:{
            weight:"bold",
            size:15
          },

          // formatter: (value, context) => {
          //   const total = context.chart.data.datasets[0].data.reduce(
          //     (a, b) => a + b,
          //     0
          //   )
          //   const percentage = ((value / total) * 100).toFixed(1) + "%"
          //   return percentage
          // }
          formatter: (value, context) => {
            const data = context.chart.data.datasets[0].data;

            const total = data.reduce((a, b) => a + b, 0);

            const percentage = ((value / total) * 100).toFixed(1) + "%";

            const label = context.chart.data.labels[context.dataIndex];

            return label + " " + percentage;
          },
        },
      },
    ],
  };

  return (
    <div className="chart-card">
      <h3>Income vs Expense</h3>
      <Pie data={data} />
    </div>
  );
}

export default ExpenseChart;
