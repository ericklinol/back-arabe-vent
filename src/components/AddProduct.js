import React, { useState } from 'react';
import axios from 'axios';

const AddProduct = () => {
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const product = { name, code, price: parseFloat(price) };

        axios.post('http://localhost:8080/api/products', product)
            .then(response => {
                console.log(response.data);
                alert('Producto agregado con éxito!');
                setName('');
                setCode('');
                setPrice('');
            })
            .catch(error => {
                console.error('Hubo un error al agregar el producto!', error);
                alert('Hubo un error al agregar el producto!');
            });
    };

    return (
        <div>
            <h2>Agregar Producto</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nombre:</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div>
                    <label>Código:</label>
                    <input type="text" value={code} onChange={(e) => setCode(e.target.value)} required />
                </div>
                <div>
                    <label>Precio:</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <button type="submit">Agregar Producto</button>
            </form>
        </div>
    );
};

export default AddProduct;