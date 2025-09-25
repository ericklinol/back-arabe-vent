import React from 'react';
import logo from './assets/logoarabe.png';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AddProduct from './components/AddProduct';
import ContainerPage from './components/ContainerPage';
import TotalSales from './components/TotalSales';
import ProductSales from './components/ProductSales';
import PurchaseEntryForm from './components/PurchaseEntryForm';
import PurchaseListByDate from './components/PurchaseListByDate';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <img src={logo} alt="Logo" className="App-logo" />
          <h1>Gestor de Productos</h1>
          <nav className="App-nav">
            <Link to="/productos" className="App-link">Agregar Producto</Link>
            <Link to="/vender-productos" className="App-link">Vender Producto</Link>
            <Link to="/ventas" className="App-link">Ver Total de Ventas</Link>
            <Link to="/venta-productos" className="App-link">Ver Ventas del Producto</Link>
            <Link to="/compras" className="App-link">Ingreso de Compras</Link>
            <Link to="/ver-compras" className="App-link">Ver Compras</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/productos" element={<AddProduct />} />
            <Route path="/vender-productos" element={<ContainerPage />} />
            <Route path="/ventas" element={<TotalSales />} />
            <Route path="/venta-productos" element={<ProductSales />} />
            <Route path="/compras" element={<PurchaseEntryForm />} />
            <Route path="/ver-compras" element={<PurchaseListByDate />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;