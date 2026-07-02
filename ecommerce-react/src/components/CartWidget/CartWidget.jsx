import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CartWidget.css";

function CartWidget() {
  const { getTotalQuantity } = useCart();

  return (
    <Link to="/cart" className="cart-widget">
      🛒 {getTotalQuantity()}
    </Link>
  );
}

export default CartWidget;