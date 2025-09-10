import { useState } from "react";
import { useCart } from "../context/CartContext";
import Products from "./Products";
import CartView from "./CartView";


export default function Shop() {
    const [view, setView] = useState("products");
    const {cart} = useCart();
    return(
        <div>
            <button onClick={() => setView("products")}>PRODUCTS</button>
            <button onClick={() => setView("cart")}>CART ({cart.length})</button>

            {view === "products" ? <Products/> : <CartView/>}
        </div>
    );
}