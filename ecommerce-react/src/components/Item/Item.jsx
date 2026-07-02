import { Link } from "react-router-dom";

function Item({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />

      <h2>{product.name}</h2>
      <p>${product.price}</p>

      {product.stock > 0 ? (
        <p>Stock disponible: {product.stock}</p>
      ) : (
        <p>Sin stock</p>
      )}

      <Link to={`/item/${product.id}`}>
        Ver detalle
      </Link>
    </article>
  );
}

export default Item;