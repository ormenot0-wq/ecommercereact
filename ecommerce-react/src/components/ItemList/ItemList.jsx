import Item from "../Item/Item";

function ItemList({ products }) {
  if (products.length === 0) {
    return <p>No hay productos disponibles en esta categoría.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ItemList;