import React, { useState } from 'react';
import TotalSales from './TotalSales';
import SearchProduct from './SearchProduct';

const SalesManager = () => {
    const [sales, setSales] = useState([]);

    const addSale = (sale) => {
        setSales(prevSales => [...prevSales, sale]);
    };

    return (
        <div>
            <SearchProduct addSale={addSale} />
            <TotalSales sales={sales} />
        </div>
    );
};

export default SalesManager;