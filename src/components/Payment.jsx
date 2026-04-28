function Payment() {
  const handlePayment = () => {
    alert("Payment Successful 🎉");
  };

  return (
    <div className="payment">
      <h2>Payment</h2>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default Payment;