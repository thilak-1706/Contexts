import { createContext, useContext, useState } from "react";

// Create the context and name it properly
const CartContext = createContext();

// Provider function
export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    // Add product to cart
    function addCart(product) {
        setCart((prevCart) => {
            const alreadyInCart = prevCart.some((item) => item.id === product.id);
            if (alreadyInCart) return prevCart;
            return [...prevCart, product];
        });
    }

    // Remove product from cart
    function removeFromCart(id) {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    }

    return (
        <CartContext.Provider value={{ cart, addCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
}

// Custom hook
export function useCart() {
    return useContext(CartContext);
}
