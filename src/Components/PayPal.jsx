import {useContext} from "react";
import {CurrencyContext} from "../App";

const PayPal = () => {

    const currency = useContext(CurrencyContext);
    console.log(currency);
    return (
        <p>Test</p>
    )
}

export default PayPal;