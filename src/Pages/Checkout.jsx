import { useCart } from "../Context/Cartcontext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css"
import axios from "axios";

export default function Checkout() {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    async function handleConfirmOrder() {

        alert("Order Placed Successfully");
        clearCart();
        for (const item of cart) {
            const { data: product } = await axios.get(`https://69a6f1f02cd1d055268f64a9.mockapi.io/product/${item.id}`);
            const updatedStock = product.stock - item.quantity;
            if (updatedStock < 0) { updatedStock = 0; }
            console.log(updatedStock);

            const res = await axios.patch(`https://69a6f1f02cd1d055268f64a9.mockapi.io/product/${item.id}`, {
                stock: updatedStock
            });
        }
        navigate("/");
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Order Summary</h2>

            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <img src={item.image} alt={item.name} style={{ width: "80px" }} />
                            </td>
                            <td className="item-quantity" >{item.quantity}</td>
                            <td className="item-price">{(item.saled_price || item.price) * item.quantity}$</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="text-end">
                <h4>Total: {cartTotal}$</h4>
                <div className="mt-3">
                    <button className="cancel-btn" onClick={() => navigate("/cart")}>
                        Cancel
                    </button>
                    <button className="done-btn" onClick={handleConfirmOrder}>
                        Confirm Order
                    </button>
                </div>
            </div>
        </div>
    );
}