import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductItem from "./ProductItem";


const API_URL='https://fakestoreapi.com/products';

function ProductDetails() {
    const [product, setProduct] = useState({});
    const params = useParams(); 

    useEffect(() => {
        fetch(`${API_URL}/${params.productId}`)
            .then((res) => res.json())
            .then((data) => setProduct(data))
    }, []);

    return (
        <ProductItem product={product} showButton={false} />
    );
}

export default ProductDetails;
