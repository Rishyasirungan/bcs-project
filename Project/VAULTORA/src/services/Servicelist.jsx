import { Services } from "./Services";

export function Servicelist() {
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

  return (
    <>
    <div className="service-list-ctr">
      {services.map((service) => (
        <Services
          title={service.title}
          heading={service.heading}
          summary={service.summary}
          image={service.image}
        />
      ))}
      </div>
    </>
  );
}
