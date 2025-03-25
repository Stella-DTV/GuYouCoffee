import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import ScrollToTop from "@/components/ScrollTop/ScrollToTop";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage/ForgotPasswordPage";
import HomePage from "@/pages/HomePage/HomePage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import SignInPage from "@/pages/SignInPage/SignInPage";
import SignUpPage from "@/pages/SignUpPage/SignUpPage";
import { createBrowserRouter, Outlet } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import NotAuthorized from "@/pages/NotAuthorized/NotAuthorized";
import AdminDashboard from "@/pages/admin/dashboard/AdminDashboard";
import CustomerDashboard from "@/pages/customer/dashboard/CustomerDashboard";
import ProductPage from "@/pages/ProductPage/ProductPage";
import ProductDetailPage from "@/pages/ProductDetailPage/ProductDetailPage";
import AdminLayout from "@/pages/admin/layout/AdminLayout";
import CategoryManagement from "@/pages/admin/category/CategoryManagement";
import CoffeeBeanManagement from "@/pages/admin/coffeeBean/CoffeeBeanManagement";
import CoffeeMixManagement from "@/pages/admin/coffeeMix/CoffeeMixManagement";
import CartPage from "@/pages/CartPage/CartPage";
import ConfirmOrderPage from "@/pages/ConfirmOrderPage/ConfirmOrderPage";
import CustomPage from "@/pages/CustomPage/CustomPage";
import PaymentCallbackPage from "@/pages/PaymentCallbackPage/PaymentCallbackPage";
import JourneyPage from "@/pages/JourneyPage/JourneyPage";
import CustomerLayout from "@/pages/customer/CustomerLayout/CustomerLayout";
import CustomerOrder from "@/pages/customer/CustomerOrder/CustomerOrder";
import CustomerProfile from "@/pages/customer/CustomerProfile/CustomerProfile";
import OrderAdminPage from "@/pages/admin/order/OrderAdminPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Header />
        <ScrollToTop />
        <Outlet />
        <Footer />
      </>
    ),
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "sign-in",
        element: <SignInPage />,
      },
      {
        path: "sign-up",
        element: <SignUpPage />,
      },
      {
        path: "forgot-password",
        element: <ForgotPasswordPage />,
      },
      {
        path: "products",
        element: <ProductPage />,
      },
      {
        path: "products/:productID",
        element: <ProductDetailPage />,
      },
      {
        path: "journey",
        element: <JourneyPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute allowedRoles={"admin"}>
        <ScrollToTop />
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "setting",
        element: (
          <div>
            <h1>Setting Page</h1>
          </div>
        ),
      },
      {
        path: "promotion",
        element: (
          <div>
            <h1>Promotion Page</h1>
          </div>
        ),
      },
      {
        path: "product/coffee-bean",
        element: <CoffeeBeanManagement />,
      },
      {
        path: "product/coffee-mix",
        element: <CoffeeMixManagement />,
      },
      {
        path: "product/category",
        element: <CategoryManagement />,
      },
      {
        path: "orders",
        element: <OrderAdminPage />,
      },
      {
        path: "customers",
        element: (
          <div>
            <h1>Customer Page</h1>
          </div>
        ),
      },
      {
        path: "account",
        element: (
          <div>
            <h1>Account Page</h1>
          </div>
        ),
      },
    ],
  },
  {
    path: "/customer-dashboard",
    element: (
      <ProtectedRoute allowedRoles={"customer"}>
        <Header />
        <ScrollToTop />
        <CustomerLayout />
        <Footer />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <CustomerDashboard />,
      },
      {
        path: "orders",
        element: <CustomerOrder />,
      },
      {
        path: "profile",
        element: <CustomerProfile />,
      },
    ],
  },
  {
    path: "/page-not-found",
    element: <NotFoundPage />,
  },
  {
    path: "/not-authorized",
    element: <NotAuthorized />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute allowedRoles={["customer", "admin"]}>
        <Header />
        <ScrollToTop />
        <Outlet />
        <Footer />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "custom",
        element: <CustomPage />,
      },
      {
        path: "payment",
        element: <PaymentCallbackPage />,
      },
    ],
  },
  {
    path: "order",
    element: (
      <ProtectedRoute allowedRoles={["customer", "admin"]}>
        <ScrollToTop />
        <ConfirmOrderPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
]);
