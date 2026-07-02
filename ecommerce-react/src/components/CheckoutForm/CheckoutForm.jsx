import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function CheckoutForm() {
  const { cart, getTotalPrice, clearCart } = useCart();

  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const [orderId, setOrderId] = useState(null);

  const handleChange = (event) => {
    setBuyer({
      ...buyer,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const order = {
      buyer,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotalPrice(),
      date: serverTimestamp()
    };

    const ordersCollection = collection(db, "orders");

    addDoc(ordersCollection, order)
      .then((docRef) => {
        setOrderId(docRef.id);
        clearCart();
      })
      .catch((error) => {
        console.error("Error al generar orden:", error);
      });
  };

  if (orderId) {
    return (
      <section>
        <h1>Compra confirmada</h1>
        <p>Tu número de orden es:</p>
        <strong>{orderId}</strong>

        <br />

        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section>
        <h1>No hay productos para comprar</h1>
        <Link to="/">Ir al catálogo</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Finalizar compra</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            name="name"
            value={buyer.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Teléfono:
          <input
            type="text"
            name="phone"
            value={buyer.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={buyer.email}
            onChange={handleChange}
            required
          />
        </label>

        <h2>Total: ${getTotalPrice()}</h2>

        <button type="submit">
          Confirmar compra
        </button>
      </form>
    </section>
  );
}

export default CheckoutForm;