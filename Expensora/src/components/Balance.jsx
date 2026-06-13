function Balance({ transactions }) {

  const amounts = transactions.map((t) => t.amount)

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0)

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0)

  const balance = income - expense

  return (
    <div className="balance-card">

      <h2>Balance: ₹{balance}</h2>

      <div className="summary">

        <div>
          <h4>💰 Income</h4>
          <p className="income">₹{income}</p>
        </div>

        <div>
          <h4>💸 Expense</h4>
          <p className="expense">₹{expense}</p>
        </div>

      </div>

    </div>
  )
}

export default Balance