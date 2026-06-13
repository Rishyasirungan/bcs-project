import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import Button from "@mui/material/Button";
import { useNavigate } from "react-router";
import { Homeservices } from "./Homeservices";
import { Services } from "../services/Services";

export function Home() {
  const homeServices = [
    {
      id: 1,
      title: "Open Savings Account",
      description:
        "Open your savings account instantly with zero balance option and secure digital onboarding.",
      shortDescription:
        "Start your banking journey with easy online account opening.",
      icon: "src/assets/home-images/account-icon.png"
    },
    {
      id: 2,
      title: "Net Banking",
      description:
        "Access your account, transfer funds, pay bills and manage transactions anytime, anywhere.",
      shortDescription: "24x7 secure online banking access.",
      icon: "src/assets/home-images/LapMac-icon.png"
    },
    {
      id: 3,
      title: "Debit Card Services",
      description:
        "Use virtual and physical debit cards for ATM withdrawals and seamless online payments.",
      shortDescription: "Secure card payments anywhere.",
      icon: "src/assets/home-images/CreditCard-Icon.png"
    },
    {
      id: 4,
      title: "Personal Loans",
      description:
        "Get instant personal loans with minimal documentation and quick approval process.",
      shortDescription: "Quick loans. Easy approval.",
      icon: "src/assets/home-images/CurrencyRupee-Icon.png"
    },
  ];

  const services = [
    {
      id: 1,
      title: "Open Savings Account",
      heading: "Easy Savings Account",
      summary:
        "Open a secure digital savings account in minutes with zero paperwork and instant activation.",
      image: "src/assets/open-account.png",
    },
    {
      id: 2,
      title: "Net Banking",
      heading: "24x7 Online Banking",
      summary:
        "Access your account, transfer funds and track transactions securely anytime anywhere.",
      image: "src/assets/net-baking.png",
    },
    {
      id: 3,
      title: "Debit Card",
      heading: "Smart Debit Card",
      summary:
        "Use virtual and physical debit card with ATM withdrawal and online payment features.",
      image: "src/assets/debit-card.png",
    },
    {
      id: 4,
      title: "Personal Loan",
      heading: "Instant Personal Loan",
      summary:
        "Apply and get approved personal loans quickly with minimal documents.",
      image: "src/assets/personal-loan.png",
    },
    {
      id: 5,
      title: "UPI Transfer",
      heading: "Fast UPI Payments",
      summary:
        "Send and receive money instantly using UPI ID or QR code with zero charges.",
      image: "src/assets/upi-transfer.png",
    },
    {
      id: 6,
      title: "Account Statement",
      heading: "Download Statements",
      summary: "Download monthly transaction statements anytime in PDF format.",
      image: "src/assets/satatement.png",
    },
  ];

  const navigate = useNavigate();
  return (
    <div className="home-ctr">
      <div className="head-line">
        <h1>Your bank, in your pocket</h1>
        <p>
          A new age bank that aims to make life easier by combining the
          conveniences of modern technology with the trustworthiness of
          conventional banking.
        </p>
      </div>
      <div className="home-a">
        <img src="src\assets\home-images\mobileview.png" alt="" />
        
        <div className="f-link">
          <Button variant="contained" onClick={() => navigate("/register")}>
            Open Account
          </Button>
          <Button variant="outlined" onClick={() => navigate("/login")}>
            Login
          </Button>
        </div>
        {/* <img src="src\assets\home-images\atmcard.png" alt="" /> */}
      </div>
      <div className="home-services">
        {homeServices.map((hs) => (
          <Homeservices
            title={hs.title}
            description={hs.description}
            shortDescription={hs.shortDescription}
            icon={hs.icon}
          />
        ))}
      </div>
      {/* {services.map((service) => (
        <Services
          title={service.title}
          heading={service.heading}
          summary={service.summary}
          image={service.image}
        />
      ))} */}
    </div>
  );
}
