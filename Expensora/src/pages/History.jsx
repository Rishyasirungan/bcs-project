function History({ transactions }) {
  return (
    <div className="history-container">
      <h2 className="history-title">Transaction History</h2>

      <div className="history-list">
        {transactions.map((t) => (
          <div className="history-card" key={t.id}>

            {/* LEFT */}
            <div className="history-left">
              <span className="history-title-text">
                {t.title}
              </span>
              <span className="history-date">
                {t.date} • {t.category}
              </span>
            </div>

            {/* RIGHT */}
            <div className="history-right">
              <span className={`amount ${t.type}`}>
                {t.type === "income" ? "+" : "-"}₹{t.amount}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default History;