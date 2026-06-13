// import { useState } from "react";
import { useNavigate } from "react-router-dom";

// function Navbar() {
//   const [darkMode, setDarkMode] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <div className={darkMode ? "navbar dark" : "navbar"}>
//       {/* LOGO */}
//       {/* <h1 className="logo">💰 Expensora</h1> */}
//       <img src="src\assets\image.png" alt="logo" className="logo"/>

//       {/* MENU */}
//       <ul className="nav-links">
//         <li onClick={() => navigate("/")}>Dashboard</li>
//         <li onClick={() => navigate("/history")}>History</li>
//         <li onClick={() => navigate("/reports")}>Reports</li>
//       </ul>

//       {/* RIGHT SIDE */}
//       <div className="nav-right">
//         {/* DARK MODE */}
//         <button onClick={() => setDarkMode(!darkMode)}>
//           {darkMode ? "☀️" : "🌙"}
//         </button>

//         {/* PROFILE */}
//         <div className="profile">👤</div>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

import { useState } from "react";

function Navbar({ currentUser, setCurrentUser }) {
  const [open, setOpen] = useState(false);

  // const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  const users = [
    { id: 1, name: "Rishi", email: "rishi@gmail.com" },
    { id: 2, name: "Kumar", email: "kumar@gmail.com" },
  ];
 

  return (
    <div className="navbar">
      <img src="src\assets\image.png" alt="logo" className="logo" />

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Dashboard</li>
        <li onClick={() => navigate("/history")}>History</li>
        <li onClick={() => navigate("/reports")}>Reports</li>
      </ul>

      {/* PROFILE */}
      <div className="profile-container">
        <div className="profile-icon" onClick={() => setOpen(!open)}>
          👤
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="profile-dropdown">
            <p>
              <strong>{currentUser.name}</strong>
            </p>
            <p>{currentUser.email}</p>

            <hr />

            <p>Switch User</p>

            {users.map((u) => (
              <div
                key={u.id}
                className="user-item"
                onClick={() => {
                  setCurrentUser(u);
                  setOpen(false);
                }}
              >
                {u.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
