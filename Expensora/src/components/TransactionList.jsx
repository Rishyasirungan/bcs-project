import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import DeleteIcon from "@mui/icons-material/Delete";
import TablePagination from "@mui/material/TablePagination";
import { useState } from "react";

function TransactionList({ transactions, deletetransaction }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const categoryIcons = {
    entertainment: "🎬",
    emergency: "🚑",
    food: "🍔",
    travel: "✈️",
    shopping: "🛒",
  };

  const sortedTransactions = [...transactions].reverse();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [date, setDate] = useState("");

  const filteredTransactions = sortedTransactions.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "All" || t.category === category;

    const matchDate =
      date === "" || t.date.toLowerCase().includes(date.toLowerCase());

    return matchSearch && matchCategory && matchDate;
  });

  return (
    <div className="transaction-list">
      <h3>Transactions</h3>

      {transactions.length === 0 ? (
        <p>No transactions added</p>
      ) : (
        // <ul>
        //   {/* {transactions.map((t) => (
        //     <li key={t.id}>
        //       <span>{t.title}</span>

        //       <span>{t.date}</span>

        //       <span className={t.type}>₹{t.amount}</span>

        //       <span>{t.type}</span>

        //       <button onClick={() => deletetransaction(t.id)}>Delete</button>
        //     </li>
        //   ))} */}

        //   {/* {transactions.map((t) => (
        //     <div className={`transaction-item ${t.type}`} key={t.id}>
        //       <div className="transaction-left">
        //         <h4>
        //           {t.type === "income" ? "💰" : "💸"}
        //           {t.title}
        //         </h4>
        //         <small>
        //           • • •
        //           {t.category === "entertainment" && "🎬"}
        //           {t.category === "emergency" && "🚑"}
        //           {t.category === "food" && "🍔"}
        //           {t.category === "travel" && "✈️"}
        //           {t.category === "shopping" && "🛒"}
        //           {t.category} • {t.date}
        //         </small>
        //       </div>

        //       <div className="transaction-right">
        //         {t.type === "income" ? "+" : "-"}₹{t.amount}
        //       </div>

        //       {/* <button onClick={() => deletetransaction(t.id)}><DeleteIcon onClick={() => deletetransaction(t.id)}/></button>

        //       <DeleteIcon
        //         style={{ cursor: "pointer", marginLeft: "10px" }}
        //         onClick={() => deletetransaction(t.id)}
        //       />
        //     </div>
        //   ))}
        // </ul> */}

        <TableContainer component={Paper}>
          <div style={{ display: "flex", gap: "55px", marginBottom: "10px" }}>
            {/* Search */}
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Category */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All</option>
              <option value="food">Food</option>
              <option value="travel">Travel</option>
              <option value="shopping">Shopping</option>
              <option value="entertainment">Entertainment</option>
              <option value="emergency">Emergency</option>
            </select>

            {/* Date */}
            <input
              type="text"
              placeholder="03 Mar"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell style={{ fontWeight: "bold" }}>Title</TableCell>
                <TableCell style={{ fontWeight: "bold" }}>Category</TableCell>
                <TableCell style={{ fontWeight: "bold" }}>Date</TableCell>
                <TableCell style={{ fontWeight: "bold" }}>Amount</TableCell>
                <TableCell style={{ fontWeight: "bold" }}>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredTransactions
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      {categoryIcons[t.category]} {t.title}
                    </TableCell>

                    <TableCell>{t.category}</TableCell>

                    <TableCell>{t.date}</TableCell>

                    <TableCell
                      align="right"
                      style={{ color: t.type === "income" ? "green" : "red" }}
                    >
                      {t.type === "income" ? "+" : "-"}₹{t.amount}
                    </TableCell>

                    <TableCell>
                      <DeleteIcon
                        style={{ cursor: "pointer" }}
                        onClick={() => deletetransaction(t.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={transactions.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 15]}
          />
        </TableContainer>
      )}
    </div>
  );
}

export default TransactionList;
