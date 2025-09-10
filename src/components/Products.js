import { useCart } from "../context/CartContext";


const PRODUCTS = [
    {id: 1, name: "Laptop"},
    {id: 2, name: "Keyboard"},
    {id: 3, name: "Mouse"},
    {id: 4, name: "Mobile"}
];
export default function Products(){
    const {addCart} = useCart();
    return(
        <div>
            <h3>Products</h3>
            {PRODUCTS.map((p) => (
                <div key={p.id}>
                    {p.name}
                    <button onClick={() => addCart(p)}>ADD TO CART</button>
                </div>
            ))
            }
        </div>
    );
}
