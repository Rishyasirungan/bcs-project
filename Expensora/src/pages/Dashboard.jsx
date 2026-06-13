import AddTransaction from "../components/AddTransaction";
import Balance from "../components/Balance";
import ExpenseChart from "../components/ExpenseChart";
import ExpenseTargetChart from "../components/ExpenseTargetChart";
import { MonthlyChart } from "../components/MonthlyChart";
import TransactionList from "../components/TransactionList";
import AlertBox from "../components/AlertBox";

function Dashboard({ transactions, setTransactions }) {
  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  const deletetransaction = (id) => {
    const updatetransaction = transactions.filter((t) => t.id !== id);
    setTransactions(updatetransaction);
  };
  return (
    <div className="dashboard">
      <Balance transactions={transactions} />

      <div className="add-chart">
        <ExpenseChart transactions={transactions} />
        <AddTransaction addTransaction={addTransaction} />
      </div>

      <TransactionList
        transactions={transactions}
        deletetransaction={deletetransaction}
      />

      <div className="day-chart">
        <ExpenseTargetChart transactions={transactions} />
        <div style={{ display: "flex", alignItems: "center" }}>
          <AlertBox transactions={transactions} />
        </div>
        {/* <MonthlyChart transactions={transactions} /> */}
      </div>
    </div>
  );
}

export default Dashboard;
