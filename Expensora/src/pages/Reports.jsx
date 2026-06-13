import ExpenseChart from "../components/ExpenseChart";
import { MonthlyChart } from "../components/MonthlyChart";

function Reports({ transactions }) {
  return (
    <div className="reports-container">

      <h2 className="reports-title">Reports & Analytics</h2>

      <div className="reports-grid">

        {/* Pie Chart */}
        <div className="report-card">
          <h3>Expense Breakdown</h3>
          <ExpenseChart transactions={transactions} />
        </div>

        {/* Monthly Chart */}
        <div className="report-card">
          <h3>Monthly Overview</h3>
          <MonthlyChart transactions={transactions} />
        </div>

      </div>

    </div>
  );
}

export default Reports;