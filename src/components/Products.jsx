import { useEffect, useState } from "react";
import ProductItem from "./ProductItem";

const API_URL = 'https://fakestoreapi.com/products';

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const getProducts = () => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((data) => setProducts(data));
    };

    const getProductsByCategory = () => {
        fetch(`${API_URL}/categories`)
            .then((res) => res.json())
            .then((data) => setCategories(data));
    }
    const getProductsInCategory = (categoryName) => {
        fetch(`${API_URL}/category/${categoryName}`)
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }


    useEffect(() => {
        getProducts();
        getProductsByCategory();
    }, []);

    return (
        <>
            <h2 className='text-center p-4'>Our Products</h2>
            <div className='container'>
                <div className="flex gap-2">
                    <a className="btn btn-success" onClick={()=>getProducts()}>All</a>
                    {
                        categories.map((category, index) => {
                            return (
                                <a className="btn btn-success" key={index} onClick={() => getProductsInCategory(category)}>{category}</a>
                            );
                        })
                    }
                </div>
                <div className="row">
                    {products.map((product) => {
                        return (
                            <div className="col-3 col-md-4 col-sm-6" key={product.id}>
                                <ProductItem product={product} showButton={true} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

export default Products;