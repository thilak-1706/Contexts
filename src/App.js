import "./App.css";
import Login from "./components/Login";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ThemeProvider from "./context/ThemeContext";


function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <Login />
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;