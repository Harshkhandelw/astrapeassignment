import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const [User, setUser] = useState(null);
  const [TotalPrice, setTotal] = useState(0);
  const [object, setObject] = useState({ id: "", qty: "" });


  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("User"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

 
  const saveUser = (newUser) => {
    setUser(newUser);
    localStorage.setItem("User", JSON.stringify(newUser));
  };

  function updatecart(id, value) {
    if (!User) return;
    let updatedCart = User.cart.map((item) =>
      item.id === id ? { ...item, qty: Number(value) } : item
    );

    setObject({ id, qty: Number(value) });
    saveUser({ ...User, cart: updatedCart });
  }

  function Update() {
    if (!User) return;
    let obj = User.cart.find((v) => object.id === v.id);
    if (!obj) return;

    let qty = obj.qty;
    let price2 = Number(obj.price.replace("$", ""));
    let Totalprice = price2 * qty;

    let updatedCart = User.cart.map((v) =>
      object.id === v.id ? { ...obj, totalPrice: "$" + Totalprice } : v
    );

    let newUser = { ...User, cart: updatedCart };

    fetch(`API_BASE${User.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    }).then(() => saveUser(newUser));
  }

  function ReducePrice(id) {
    if (!User) return;
    let obj = User.cart.find((v) => v.id === id);
    if (!obj) return;

    let qty = obj.qty - 1;
    let price2 = Number(obj.price.replace("$", ""));
    let updatedCart;

    if (qty >= 1) {
      let totalPrice = price2 * qty;
      updatedCart = User.cart.map((v) =>
        v.id === id ? { ...obj, qty, totalPrice: "$" + totalPrice } : v
      );
    } else {
      updatedCart = User.cart.filter((v) => v.id !== id);
    }

    let newUser = { ...User, cart: updatedCart };

    fetch(`API_BASE${User.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    }).then(() => saveUser(newUser));
  }

  function increasPrice(id) {
    if (!User) return;
    let obj = User.cart.find((v) => v.id === id);
    if (!obj) return;

    let qty = obj.qty + 1;
    let price2 = Number(obj.price.replace("$", ""));
    let totalPrice = price2 * qty;

    let updatedCart = User.cart.map((v) =>
      v.id === id ? { ...obj, qty, totalPrice: "$" + totalPrice } : v
    );

    let newUser = { ...User, cart: updatedCart };

    fetch(`API_BASE${User.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    }).then(() => saveUser(newUser));
  }

  function RemoveProduct(id) {
    if (!User) return;

    let updatedCart = User.cart.filter((v) => v.id !== id);
    let newUser = { ...User, cart: updatedCart };

    fetch(`API_BASE${User.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    }).then(() => saveUser(newUser));
  }

  function GoToShop() {
    navigate("/Shop");
  }

  useEffect(() => {
    if (User && User.cart) {
      let total = User.cart.reduce(
        (sum, item) => sum + Number(item.totalPrice.replace("$", "")),
        0
      );
      setTotal(total);
    }
  }, [User]);

  return (
    <>
      <div className="hero">
        <div className="container">
          <h1>Cart</h1>
        </div>
      </div>

      <div className="untree_co-section before-footer-section">
        <div className="container">
          <div className="row mb-5">
            <form className="col-md-12" method="post">
              <div className="site-blocks-table">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                      <th>Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {User?.cart?.map((v, i) => (
                      <tr key={v.id}>
                        <td>
                          <img src={v.img} alt="Image" className="img-fluid" />
                        </td>
                        <td>
                          <h2 className="h5 text-black">Product {i + 1}</h2>
                        </td>
                        <td>{v.price}</td>
                        <td>
                          <div className="input-group">
                            <button
                              type="button"
                              onClick={() => ReducePrice(v.id)}
                            >
                              -
                            </button>
                            <input
                              type="text"
                              value={v.qty}
                              onChange={(e) => updatecart(v.id, e.target.value)}
                            />
                            <button
                              type="button"
                              onClick={() => increasPrice(v.id)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>{v.totalPrice}</td>
                        <td>
                          <button onClick={() => RemoveProduct(v.id)}>X</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </form>
          </div>

          <div className="row">
            <div className="col-md-6">
              <button onClick={Update}>Update Cart</button>
              <button onClick={GoToShop}>Continue Shopping</button>
            </div>

            <div className="col-md-6">
              <h3>Cart Totals</h3>
              <p>Subtotal: ${TotalPrice}</p>
              <p>Total: ${TotalPrice}</p>
              <button>Proceed To Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
