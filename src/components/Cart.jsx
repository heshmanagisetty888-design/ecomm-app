import { useEffect, useState } from "react";
import Footer from "./Footer"
import Header from "./Header"

function Cart(){
     const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

      // 🔹 NEW: ensure each item has quantity
    const cartWithQty = cart.map(item => ({
      ...item,
       quantity: item.quantity || 1
    }));

    setCartItems(cartWithQty);
  }, []);
  let totalPrice = 0;
  cartItems.forEach(item => {
    totalPrice += item.price*item.quantity;
  });
  const increaseQty = (index) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity += 1;
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const decreaseQty = (index) => {    
    const updatedCart = [...cartItems];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCartItems(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));}
  };
  
   return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
        <h1>Your Cart</h1>
        {cartItems.length === 0 ? (
          <h3>No items in cart</h3>
        ) : (
          <div className="products" style={{marginTop:0,marginBottom:0}}>
            {cartItems.map((item, index) => (
              <div className="product" key={index}>
                <img src={item.thumbnail} alt={item.title} />
                <h3>{item.title}</h3>
                <p>Price: ${item.price}</p>
                <div>
                  <button onClick={() => decreaseQty(index)}>-</button>
                  <span style={{ margin: "0 20px" }}>Item count: {item.quantity}</span>
                  <button onClick={() => increaseQty(index)}>+</button>
                </div>
                <button onClick={()=>{
                    const updatedCart = cartItems.filter((_, i) => i !== index);
                    setCartItems(updatedCart);
                    localStorage.setItem("cart", JSON.stringify(updatedCart));
                }}>Remove</button>
              </div>

            ))}
          </div>
        )}
        <h2>Total Price: ${totalPrice}</h2>
      </div>

      <Footer />
    </>
  );
}
export default Cart