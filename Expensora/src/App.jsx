// import { useState, useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./index.css";
// import Navbar from "./components/Navbar";
// import Dashboard from "./pages/Dashboard";

// function App() {
//   const [transactions, setTransactions] = useState(() => {
//     const saved = localStorage.getItem("transactions")
//     return saved ? JSON.parse(saved) : []
//   })

//   useEffect(() => {
//     localStorage.setItem(
//       "transactions",
//       JSON.stringify(transactions)
//     )
//   }, [transactions])
//   return (
//     <>
//       <Navbar />
//       <Dashboard
//         transactions={transactions}
//         setTransactions={setTransactions}
//       />
//     </>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Reports from "./pages/Reports";

import { Routes, Route } from "react-router-dom";

function App() {

  const users = [
    { id: 1, name: "Rishi", email: "rishi@gmail.com" },
    { id: 2, name: "Kumar", email: "kumar@gmail.com" },
  ];

  const [currentUser, setCurrentUser] = useState(users[0]);

  // 🔹 LocalStorage Load
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(currentUser.name);
    return saved ? JSON.parse(saved) : [];
  });

  // 🔹 LocalStorage Save
  useEffect(() => {
    const saved = localStorage.getItem(currentUser.name);
    setTransactions(saved ? JSON.parse(saved) : []);
  }, [currentUser]);

  

  

  return (
    <>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      <Routes>
        {/* Dashboard */}
        <Route
          path="/"
          element={
            <Dashboard
              transactions={transactions}
              setTransactions={setTransactions}
            />
          }
        />

        {/* History */}
        <Route
          path="/history"
          element={<History transactions={transactions} />}
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={<Reports transactions={transactions} />}
        />
      </Routes>
    </>
  );
}

export default App;
