import PayPal from "./PayPal";

const Payment = ({currency}) => {
    return (
        <PayPal currency={currency}/>
    )
}

export default Payment;