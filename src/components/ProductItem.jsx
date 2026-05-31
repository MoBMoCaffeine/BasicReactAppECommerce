import { Link } from "react-router-dom";


function ProductItem(props) {
    const {showButton} = props;

    return (
        <>
            <div className="card" style={{ width: 18 + 'em' }}>
                <img src={props.product.image} className="card-img-top" alt={props.product.title} />
                <div className="card-body">
                    <h5 className="card-title">{props.product.title}</h5>
                    <p className="card-text">{props.product.description}</p>
                    <p>Price: {props.product.price}$</p>
                    {showButton &&
                        <Link to={`/product/${props.product.id}`} className="btn btn-primary">Details</Link>
                    }
                </div>
            </div>
        </>
    );
}
export default ProductItem;