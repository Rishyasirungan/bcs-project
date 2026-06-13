import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 BarElement,
 Tooltip,
 Legend
} from "chart.js"
import { color } from "chart.js/helpers"

import { Bar } from "react-chartjs-2"

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export function MonthlyChart({transactions}){

const monthlyData = {
 Jan: { income: 0, expense: 0 },
 Feb: { income: 0, expense: 0 },
 Mar: { income: 0, expense: 0 }
}

transactions.forEach((t) => {

 if (t.date.includes("Jan")) {
  if (t.type === "income") monthlyData.Jan.income += t.amount
  else monthlyData.Jan.expense += t.amount
 }

 if (t.date.includes("Feb")) {
  if (t.type === "income") monthlyData.Feb.income += t.amount
  else monthlyData.Feb.expense += t.amount
 }

 if (t.date.includes("Mar")) {
  if (t.type === "income") monthlyData.Mar.income += t.amount
  else monthlyData.Mar.expense += t.amount
 }

})

const data = {
 labels: ["Jan", "Feb", "Mar"],
 datasets: [
  {
   label: "Income",
   data: [
    monthlyData.Jan.income,
    monthlyData.Feb.income,
    monthlyData.Mar.income
   ],
   backgroundColor: "green",
  },
  {
   label: "Expense",
   data: [
    monthlyData.Jan.expense,
    monthlyData.Feb.expense,
    monthlyData.Mar.expense
   ],
   backgroundColor: "red",
  }
 ]
}

 return <Bar data={data}/>
}