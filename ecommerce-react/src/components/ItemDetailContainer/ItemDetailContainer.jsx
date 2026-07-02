import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  doc,
  getDoc
} from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemDetail from "../ItemDetail/ItemDetail";

function ItemDetailContainer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);

    const productRef = doc(db, "products", itemId);

    getDoc(productRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({
            id: snapshot.id,
            ...snapshot.data()
          });
        }
      })
      .catch((error) => {
        console.error("Error al obtener detalle:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  if (loading) {
    return <h2>Cargando detalle...</h2>;
  }

  if (!product) {
    return <h2>Producto no encontrado</h2>;
  }

  return <ItemDetail product={product} />;
}

export default ItemDetailContainer;