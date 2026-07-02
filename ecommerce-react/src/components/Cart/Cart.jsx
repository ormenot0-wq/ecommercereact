import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function Cart() {
  const {
    cart,
    removeItem,
    clearCart,
    getTotalPrice
  } = useCart();

  if (cart.length === 0) {
    return (
      <section>
        <h1>Carrito vacío</h1>
        <p>No hay productos agregados al carrito.</p>
        <Link to="/">Ir al catálogo</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Carrito de compras</h1>

      {cart.map((item) => (
        <article key={item.id} className="cart-item">
          <h2>{item.name}</h2>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio unitario: ${item.price}</p>
          <p>Subtotal: ${item.price * item.quantity}</p>

          <button onClick={() => removeItem(item.id)}>
            Eliminar
          </button>
        </article>
      ))}

      <h2>Total: ${getTotalPrice()}</h2>

      <button onClick={clearCart}>
        Vaciar carrito
      </button>

      <Link to="/checkout">
        Finalizar compra
      </Link>
    </section>
  );
}

export default Cart;