import React, { useState, useEffect } from 'react';
import apiClient from '../utils/axiosConfig';
import './SearchProduct.css';

const ProductSales = () => {
    const [code, setCode] = useState('');
    const [date, setDate] = useState('');
    const [salesData, setSalesData] = useState([]);
    const [suggestions, setSuggestions] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');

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
            const response = await apiClient.get(`/api/sales/product-sales`, {
                params: {
                    code: code || null,
                    date: date || null
                }
            });
            setSalesData(response.data);
            setErrorMessage('');
        } catch (error) {
            console.error('Error al obtener las ventas del producto!', error);
            setErrorMessage('Error al obtener las ventas del producto!');
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setCode(suggestion.code);
        setSuggestions([]);
    };

    return (
        <div>
            <form onSubmit={handleSearch}>
                <div className="form-group">
                    <h2>Buscar Ventas del Producto</h2>
                    <label htmlFor="code">Código del Producto:</label>
                    <input
                        type="text"
                        id="code"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />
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
                <div className="form-group">
                    <label htmlFor="date">Fecha de Venta:</label>
                    <input
                        type="date"
                        id="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                </div>
                <button type="submit">Buscar</button>
            </form>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            {salesData.length > 0 && (
                <div>
                    <h3>Ventas del Producto</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Nombre del Producto</th>
                                <th>Cantidad Vendida</th>
                                <th>Total Vendido</th>
                            </tr>
                        </thead>
                        <tbody>
                            {salesData.map((data, index) => (
                                <tr key={index}>
                                    <td>{data[0]}</td>
                                    <td>{data[1]}</td>
                                    <td>${data[2].toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ProductSales;
