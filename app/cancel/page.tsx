export default function Cancel() {
  return (

    <div className="cancel-container"> 
      <h1 className="cancel-title">❌ Payment Canceled</h1> 
        <p className="cancel-message"> Your payment was canceled. You can return to checkout and try again. </p> 
        <a href="/checkout" className="cancel-button">Back to Checkout</a> 
    </div>


    /*
    <div className="cancel-container">
      <h1 className="cancel-title">❌ Payment Canceled</h1>
      <p className="cancel-message">Your payment was canceled. You can return to checkout and try again.</p>
      <a href="/checkout" className="cancel-button">Back to Checkout</a>
    </div>
    */
  )
}
