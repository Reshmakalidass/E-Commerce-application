import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../store/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map(item => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <p>Qty: {item.quantity}</p>
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Remove
          </button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}
