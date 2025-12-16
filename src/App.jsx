import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import Aboutpage from "./pages/About/Aboutpage";
import ContactPage from "./pages/Contact/ContactPage";
import ProductPage from "./pages/Product/ProductPage";

import Layout from "./admin/Layout";
import Login from "./admin/Login";
import ProtectedRoute from "./admin/ProtectedRoute";
import SliderManagement from "./admin/SliderManagement";
import AddProduct from "./admin/AddProduct";
import ProductsList from "./admin/ProductsList";

import { AuthProvider } from "./admin/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./admin/ProductContext";
import { OrderProvider } from "./admin/OrderContext"; // ✅ ADD THIS
import OrderManagement from "./admin/OrderManagement";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        {/* ✅ OrderProvider must be OUTSIDE */}
        <OrderProvider>

          <CartProvider>
            <Navbar />

            <ProductProvider>
              <Routes>
                {/* PUBLIC */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<Aboutpage />} />
                <Route path="/products" element={<ProductPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin-login" element={<Login />} />

                {/* ADMIN */}
                <Route
                  path="/admin-dashboard"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <AddProduct />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin/slider-management"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <SliderManagement />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin/products"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <ProductsList />
                      </Layout>
                    </ProtectedRoute>
                  }
                />

                {/* 🔥 NEW ADMIN ORDER PAGE */}
                <Route
                  path="/admin/orders"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <OrderManagement />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </ProductProvider>

            <Footer />
          </CartProvider>

        </OrderProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
