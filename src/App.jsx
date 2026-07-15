import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import NotFound from "./Pages/NotFound";
import ProductsPage from "./Pages/ProductsPage";
import RegisterForm from "./Pages/RegisterForm";
import Login from "./Pages/Login";
import Profile from "./Pages/Profile";
import ProtectedRoute from "./Guards/ProtectedRoute";
import PublicRoute from "./Guards/PublicRoute";
import CheckoutGuard from "./Guards/CheckoutGuard";
import Details from "./Pages/Details";
import Home from "./Pages/Home";
import Checkout from "./Pages/Checkout";

// Import your Cart components and Context Provider
import Cart from "./Pages/Cart";
 import { CartProvider } from "./Context/Cartcontext";
import SearchProvider from "./Context/SearchContext";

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
        { index: true, element: <Home /> },
        { path: "account", element: <Profile /> },
        { path: "categories/:categoryName", element: <ProductsPage /> },
        { path: "cart", element: <Cart /> },
        { path: "details/:id", element: <Details /> },
        {
          path: "checkout",
          element: (
            <CheckoutGuard>
              <Checkout />
            </CheckoutGuard>
          )
        },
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
        <SearchProvider>
          <RouterProvider router={router} />
        </SearchProvider>
      </CartProvider>

  );
}