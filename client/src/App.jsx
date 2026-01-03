import {BrowserRouter,Routes,Route } from "react-router-dom"
import Register from "./components/register"
import Login from "./components/login"
import Home from "./components/home"
import Navbar from "./components/Navbar"
import AuthProvider from "./AuthProvider"
import Dashboard from "./components/Dashboard/Dashboard"
import ProductedRoute from "./ProductedRoute"
import PublicRoute from "./PublicRoute"


function App() {

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path='/' element={<PublicRoute> <Login /> </PublicRoute>} />
          <Route path="/register/" element={<PublicRoute> <Register /> </PublicRoute>} />
          <Route path="/dashboard" element={<ProductedRoute> <Dashboard /> </ProductedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
