import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import NotFound from "./Pages/NotFound";
import ProductsPage from "./Pages/ProductsPage";
import RegisterForm from "./Pages/RegisterForm";
import Login from "./Pages/Login";
import Profile from "./Pages/Profile";
import ProtectedRoute from "./Guards/ProtectedRoute";
import PublicRoute from "./Guards/PublicRoute";
import Details from "./Pages/Details";
import { CartProvider } from "./Pages/Cartcontext";
import Cart from "./Pages/Cart";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <ProductsPage /> },
        { path: "products", element: <ProductsPage /> },
        { path: "account", element: <Profile /> },
        { path: "cart", element: <Cart /> },
        { path: "wishlist", element: <NotFound /> },
        { path: "details/:id", element: <Details /> },
      ],
    },
    {
      path: "/login",
      element: (
        <PublicRoute>
          <Login />
        </PublicRoute>
      ),
    },
    {
      path: "/register",
      element: (
        <PublicRoute>
          <RegisterForm />
        </PublicRoute>
      ),
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);

  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}