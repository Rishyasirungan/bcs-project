// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import LaptopMacIcon from "@mui/icons-material/LaptopMac";
// import CreditCardIcon from "@mui/icons-material/CreditCard";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

export function Homeservices({title, description, shortDescription, icon}){
    return(
        <>
        <div>
            <img src={icon} alt="" />
            <h1>{title}</h1>
            <p>{description}</p>
            <h3>{shortDescription}</h3>
        </div>
        </>
    )
}