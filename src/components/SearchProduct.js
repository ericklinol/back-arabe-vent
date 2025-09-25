import React, { useState, useEffect } from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import logo from '../assets/logoarabe.png';
import './SearchProduct.css';
import apiClient from '../utils/axiosConfig';

const SearchProduct = ({ addSale }) => {
    const [code, setCode] = useState('');
    const [products, setProducts] = useState([]);
    const [searched, setSearched] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [llevar, setLlevar] = useState(false);

    useEffect(() => {
        if (code.length > 1) {
            const fetchSuggestions = async () => {
                try {
                    const response = await apiClient.get(`/api/products/search?query=${code}`);
                    setSuggestions(response.data);
                } catch (error) {
                    console.error('Error al buscar productos!', error);
                }
            };
            fetchSuggestions();
        } else {
            setSuggestions([]);
        }
    }, [code]);

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const response = await apiClient.get(`/api/products/${code}`);
            if (!products.some(product => product.code === response.data.code)) {
                setProducts(prevProducts => [...prevProducts, { ...response.data, quantity: 1 }]);
            }
            setSearched(searched);
            setErrorMessage('');
            setCode('');
            setSuggestions([]);
        } catch (error) {
            console.error('Producto no encontrado!', error);
            setErrorMessage('Producto no encontrado!');
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setCode(suggestion.code);
        setSuggestions([]);
    };

    const handleQuantityChange = (index, value) => {
        const newProducts = [...products];
        newProducts[index].quantity = parseInt(value, 10);
        setProducts(newProducts);
    };

    const handleRemoveProduct = (index) => {
        const newProducts = [...products];
        newProducts.splice(index, 1);
        setProducts(newProducts);
    };

    const getTotal = () => {
        const llevarCost = llevar ? 1 : 0;
        const productsTotal = products.reduce((total, product) => {
            return total + (product.price * product.quantity);
        }, 0);
        return productsTotal + llevarCost;
    };

    const handlePrintAndSave = async () => {
        const companyDescription = "Comida del Medio Oriente en Guayaquil 🌯🧆🥗\nDirección:📍Alborada 7ma etapa MZ 711 Villa 2\nTeléfono: 0991718988";

        const printContent = `
            <html>
                <head>
                    <title>Imprimir</title>
                    <style>
                        body { font-family: Arial, sans-serif; }
                        .company-info { text-align: center; }
                        .company-logo { width: 100px; height: auto; }
                        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f2f2f2; }
                    </style>
                </head>
                <body>
                    <div class="company-info">
                        <img src="${logo}" alt="Logo" class="company-logo" />
                        <h2>El Arabe Original</h2>
                        <p>${companyDescription.replace(/\n/g, '<br/>')}</p>
                    </div>
                    <h2>Factura</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Cantidad</th>
                                <th>Nombre</th>
                                <th>Precio</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${products.map(product => `
                                <tr>
                                    <td>${product.quantity}</td>
                                    <td>${product.name}</td>
                                    <td>$${product.price.toFixed(2)}</td>
                                    <td>$${(product.price * product.quantity).toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    ${llevar ? '<p><strong>Llevar:</strong> $1.00</p>' : ''}
                    <h3>Total a Pagar: $${getTotal().toFixed(2)}</h3>
                </body>
            </html>
        `;

        const newWindow = window.open('', '', 'width=800,height=600');
        newWindow.document.write(printContent);
        newWindow.document.close();
        newWindow.print();

        const sale = {
            date: new Date(),
            total: getTotal(),
            products: products.map(product => ({
                code: product.code,
                name: product.name,
                price: product.price,
                quantity: product.quantity,
            })),
            llevar: llevar
        };
        try {
            const response = await apiClient.post(`/api/sales`, sale);
            console.log('Venta guardada:', response.data);
            addSale(response.data);
            // Limpiar productos después de la venta
            setProducts([]);
            setCode('');
            setLlevar(false);
        } catch (error) {
            console.error('Error al guardar la venta:', error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSearch}>
                <div className="form-group">
                    <h2>Vender Producto</h2>
                    <label htmlFor="code">Código:</label>
                    <input
                        type="text"
                        id="code"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        required
                    />
                    <button type="submit">Buscar Producto</button>
                    {suggestions.length > 0 && (
                        <ul className="suggestions">
                            {suggestions.map((suggestion, index) => (
                                <li key={index} onClick={() => handleSuggestionClick(suggestion)}>
                                    {suggestion.name} ({suggestion.code})
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </form>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            {products.length > 0 && (
                <div>
                    <h3>Productos Encontrados</h3>
                    <div className="product-details">
                        <div className="form-group">
                            <label>Eliminar</label>
                        </div>
                        <div className="form-group">
                            <label>Cantidad</label>
                        </div>
                        <div className="form-group">
                            <label>Nombre</label>
                        </div>
                        <div className="form-group">
                            <label>Código</label>
                        </div>
                        <div className="form-group">
                            <label>Precio</label>
                        </div>
                        <div className="form-group">
                            <label>Total</label>
                        </div>
                    </div>
                    {products.map((product, index) => (
                        <div className="product-details" key={index}>
                            <div className="form-group">
                                <button onClick={() => handleRemoveProduct(index)}><FaTrashAlt /></button>
                            </div>
                            <div className="form-group">
                                <input
                                    type="number"
                                    id={`quantity_${index}`}
                                    value={product.quantity}
                                    min="1"
                                    onChange={(e) => handleQuantityChange(index, e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <input type="text" id={`name_${index}`} value={product.name} readOnly />
                            </div>
                            <div className="form-group">
                                <input type="text" id={`code_${index}`} value={product.code} readOnly />
                            </div>
                            <div className="form-group">
                                <input type="text" id={`price_${index}`} value={product.price} readOnly />
                            </div>
                            <div className="form-group">
                                <input type="text" id={`total_${index}`} value={`$${(product.price * product.quantity).toFixed(2)}`} readOnly />
                            </div>
                        </div>
                    ))}
                    <div className="llevar-option">
                        <label>
                            <input
                                type="checkbox"
                                checked={llevar}
                                onChange={() => setLlevar(!llevar)}
                            />
                            Llevar ($1.00)
                        </label>
                    </div>
                    <div className="total-to-pay">
                        <h3>Total a Pagar:</h3>
                        <input type="text" value={`$${getTotal().toFixed(2)}`} readOnly />
                    </div>
                    <button onClick={handlePrintAndSave}>Cobrar</button>
                </div>
            )}
        </div>
    );
};

export default SearchProduct;
