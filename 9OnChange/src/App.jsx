// onChange = event handler used primarily with form elements
//            ex. <input>, <textarea>, <select>, <radio>
//            Triggers a function every time the value of the 
//            input changes

import React, {useState} from 'react'

function App() {

  // string example
  let [name, setName] = useState('Guest')

  // create a function to handle the name change
  function handleNameChange(event) {
    setName(event.target.value);
  }

  // number example
  let [quantity, setQuantity] = useState(1)
 
  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }
  
  // text area example: comment section
  let [comment, setComment] = useState('')

  function handleTextAreaChange(event) {
    setComment(event.target.value);
  }

  // select example, dropdown menu for payment
  let [payment, setPayment] = useState('')

  function handlePaymentChange(event) {
    setPayment(event.target.value);
  }

  // radio example, deliver method
  let [shipping, setShipping] = useState('')

  function handleShippingChange(event) {
    setShipping(event.target.value);
  }

  return (
    <>
      <div>
        <input value={name} onChange={handleNameChange}/>
        <p> Name: {name}</p>

        <input value={quantity} onChange={handleQuantityChange} type="number"/>
        <p> Quantity: {quantity}</p>

        <textarea value={comment} onChange={handleTextAreaChange} 
        placeholder ="Enter delivery instruction"/>
        <p> Comment: {comment}</p>

        <select value={payment} onChange={handlePaymentChange}>
          <option value="">--Choose Payment Method--</option>
          <option value="credit">Credit Card</option>
          <option value="debit">Debit Card</option>
          <option value="paypal">Paypal</option>
        </select>
        <p> Payment: {payment}</p>

        <label>
          <input type="radio" value="Pick Up"
            checked={shipping === "Pick Up"} onChange={handleShippingChange} />
          Pickup
        </label> <br></br>
        <label>
          <input type ="radio" value="Delivery"
          checked={shipping === "Delivery"} onChange={handleShippingChange}/>
          Delivery
        </label>
          <p> Delivery Method: {shipping}</p>
      </div>
    </>
  )
}

export default App
