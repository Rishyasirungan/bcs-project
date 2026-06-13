import React, { useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

function ExpenseTargetChart({ transactions }) {
  const monthlyTarget = 13000;

  // expense transactions mattum
  const expenseTransactions = transactions.filter((t) => t.type === "expense");

  // labels (dates)
  const labels = expenseTransactions.map((t) => t.date);

  // expense values
  const expenseValues = expenseTransactions.map((t) => t.amount);

  // target line values
  const targetLine = labels.map(() => monthlyTarget);

  // total expense calculate
  const totalExpense = expenseTransactions.reduce(
    (sum, t) => sum + t.amount,
    0,
  );

  // useEffect(() => {
  //   if (totalExpense > monthlyTarget) {
  //     alert("⚠️ Expense crossed your monthly target!");
  //   }
  // }, [totalExpense]);

  const today = new Date();

  const currentDay = today.getDate();

  const totalDays = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
  ).getDate();

  // expense total
  // const totalExpense = transactions
  //  .filter((t) => t.type === "expense")
  //  .reduce((sum, t) => sum + t.amount, 0)

  // prediction
  const predictedExpense = (totalExpense / currentDay) * totalDays;

  // if (predictedExpense > monthlyTarget) {
  //   alert(`⚠️ You may spend ₹${Math.round(predictedExpense)} this month`);
  // }

  const predictionLine = labels.map(() => predictedExpense)

  const data = {
    labels: labels,
    //   datasets: [
    //    {
    //     label: "Daily Expense",
    //     data: expenseValues,
    //     borderColor: "red",
    //     backgroundColor: "red",
    //     tension: 0.3
    //    },
    //    {
    //     label: "Monthly Target",
    //     data: targetLine,
    //     borderColor: "blue",
    //     borderDash: [5,5],
    //     tension: 0.3
    //    }
    //   ]

    datasets: [
      {
        label: "Daily Expense",
        data: expenseValues,
        borderColor: "red",
      },
      {
        label: "Target",
        data: targetLine,
        borderColor: "blue",
        borderDash: [5, 5],
      },
      {
        label: "Prediction",
        data: predictionLine,
        borderColor: "green",
        borderDash: [2, 2],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div style={{ width: "600px" }}>
      <h3>Expense Target Tracking</h3>
      <Line data={data} options={options} />
    </div>
  );
}

export default ExpenseTargetChart;
