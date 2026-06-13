import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import "./index.css";
import { data, Navigate, Route, Routes } from "react-router";
import { NavLink, Link } from "react-router";
import ListIcon from "@mui/icons-material/List";
import logo from "/src/assets/vaultora_transparent.png";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Login } from "./Login";
import { Register } from "./Register";
import { Home } from "./home-page/home";
import CampaignIcon from '@mui/icons-material/Campaign';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Servicelist } from "./services/Servicelist";


function App() {
  return (
    <>
      <nav className="header-container">
        <Link to="/">
          <img className="logo" src={logo} alt="Vaultora logo" />
        </Link>
        <Stack className="nav-bar" direction="row" spacing={2}>
          <Button variant="" endIcon={<ExpandMoreIcon />}>
            <Link to="/">Home</Link>
          </Button>
          <Button variant="" endIcon={<ExpandMoreIcon />}>
            <Link to="/services">Services</Link>
          </Button>
          <Button variant="" endIcon={<ExpandMoreIcon />}>
            <Link to="/addmovie">About</Link>
          </Button>
          <Button variant="" >
            <Link to="/addmovie">Contact Us</Link>
          </Button>
        </Stack>
        <div className="anouncement">
        <LocationOnIcon />
        <CampaignIcon />
        </div>
        <Button variant="contained" endIcon={<ExpandMoreIcon />}>
          <Link to="/login">Login</Link>
        </Button>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Servicelist />} />
      </Routes>
    </>
  );
}

export default App;


