import { Navigate } from "react-router-dom";
import { useCart } from "../Context/Cartcontext";

export default function CheckoutGuard({children}) {
  const { cart } = useCart();
console.log(cart);
  if ( cart.length === 0) {
    return <Navigate to="/cart" />;
  }

  return children;
}