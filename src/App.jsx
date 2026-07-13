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
import Home from "./Pages/Home";

// Import your Cart components and Context Provider
import Cart from "./Pages/Cart"; 
import { CartProvider } from "./Pages/Cartcontext";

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
        { path: "products", element: <ProductsPage /> },
        { path: "account", element: <Profile /> },
        // Linked the actual Cart component instead of the NotFound component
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

  // Wrapped the RouterProvider inside CartProvider to enable global cart state access
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}