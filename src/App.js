import './App.css';
import Payment from "./Components/Payment";
import {createContext, useState} from "react";

export const CurrencyContext = createContext("USD");

const App = () => {

    const [currency, setCurrency] = useState("USD");
    const updateCurrency = () => {
        setCurrency("EUR");
    };

  return (
      <>
          <CurrencyContext.Provider value={{currency, updateCurrency}}>
              <Payment />

              <button onClick={updateCurrency}>Change currency</button>
          </CurrencyContext.Provider>
      </>
      )
}

export default App;
