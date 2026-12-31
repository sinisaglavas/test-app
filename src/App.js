import './App.css';
import Payment from "./Components/Payment";
import {createContext} from "react";

const App = () => {
    const currency = "USD";

    const CurrencyContext = createContext("USD");

  return (
      <Payment currency={currency}/>
      )
}

export default App;
