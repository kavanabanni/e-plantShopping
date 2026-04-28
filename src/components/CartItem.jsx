import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";

function CartItem() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {items.length === 0 && <p>Your cart is empty</p>}

      {items.map(item => (
        <div key={item.id} style={{ margin: "15px" }}>
          
          <h3>{item.name}</h3>
          <p>Price: ${item.price}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Total: ${item.price * item.quantity}</p>

          {/* Increase Button */}
          <button
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, amount: 1 }))
            }
          >
            +
          </button>

          {/* Decrease Button */}
          <button
            onClick={() =>
              dispatch(updateQuantity({ id: item.id, amount: -1 }))
            }
          >
            -
          </button>

          {/* Delete Button */}
          <button onClick={() => dispatch(removeItem(item.id))}>
            Delete
          </button>
        </div>
      ))}

      {/* Total Cart Amount */}
      <h2>Total Cart Amount: ${total}</h2>

      {/* Checkout Button */}
      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      {/* Continue Shopping Button */}
      <button onClick={() => window.location.reload()}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;