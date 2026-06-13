function AlertBox({ transactions, target = 13000 }) {

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const isExceeded = totalExpense > target;

  return (
    <div className={`alert-box ${isExceeded ? "danger" : "success"}`}>

      <h4>
        {isExceeded ? "⚠️ Limit Exceeded" : "✅ Under Control"}
      </h4>

      <p>
        Expense: ₹{totalExpense} / ₹{target}
      </p>

    </div>
  );
}

export default AlertBox;