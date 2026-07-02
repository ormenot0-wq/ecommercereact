import { useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "../ItemCount/ItemCount";
import { useCart } from "../../context/CartContext";

function ItemDetail({ product }) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAdded(true);
  };

  return (
    <section className="item-detail">
      <img src={product.image} alt={product.name} />

      <div>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p>Precio: ${product.price}</p>

        {product.stock > 0 ? (
          <>
            {!added ? (
              <ItemCount stock={product.stock} onAdd={handleAdd} />
            ) : (
              <Link to="/cart">Terminar compra</Link>
            )}
          </>
        ) : (
          <p>Este producto no tiene stock disponible.</p>
        )}
      </div>
    </section>
  );
}

export default ItemDetail;