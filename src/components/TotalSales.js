import React, { useState } from 'react';
import apiClient from '../utils/axiosConfig';
import { DatePicker, Button, Table, message } from 'antd';
import moment from 'moment';
import './TotalSales.css';

const { RangePicker } = DatePicker;

const TotalSales = () => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(false);
    const [noDataMessage, setNoDataMessage] = useState('');
    const [selectedDates, setSelectedDates] = useState(null);
    const [showTable, setShowTable] = useState(false);

    // Función para actualizar las fechas seleccionadas en el estado
    const handleDateChange = (dates) => {
        setSelectedDates(dates);
        // Puedes ejecutar la búsqueda automáticamente al seleccionar las fechas si lo deseas
        // if (dates && dates.length === 2) {
        //     handleSearch(dates);
        // }
    };

    // Función para realizar la búsqueda cuando se hace clic en "Buscar"
    const handleSearch = (dates = selectedDates) => {
        if (!dates || dates.length !== 2) {
            message.error('Por favor selecciona un rango de fechas válido.');
            setSales([]);
            setShowTable(false);
            return;
        }

        const startDate = dates[0].format('YYYY-MM-DD');
        const endDate = dates[1].format('YYYY-MM-DD');

        setLoading(true);
        apiClient.get('/api/sales/search', {
            params: {
                startDate: startDate,
                endDate: endDate
            }
        })
            .then(response => {
                setLoading(false);
                if (response.data.length === 0) {
                    setNoDataMessage('No se encontraron ventas para el rango de fechas seleccionado.');
                    setSales([]);
                    setShowTable(false);
                } else {
                    setSales(response.data);
                    setNoDataMessage('');
                    setShowTable(true);
                }
            })
            .catch(error => {
                setLoading(false);
                message.error('Error al obtener las ventas. Por favor, intenta de nuevo.');
                console.error('Error al obtener las ventas:', error);
                setShowTable(false);
            });
    };

    const columns = [
        {
            title: 'Fecha',
            dataIndex: 'date',
            key: 'date',
            render: (text) => moment(text).format('DD/MM/YYYY')
        },
        {
            title: 'Productos',
            dataIndex: 'products',
            key: 'products',
            render: (products) => products.map((product, idx) => (
                <div key={idx}>
                    {product.quantity} x {product.name}
                </div>
            ))
        },
        {
            title: 'Total',
            dataIndex: 'total',
            key: 'total',
            render: (total) => `$${total.toFixed(2)}`
        },
        {
            title: 'Llevar',
            dataIndex: 'llevar',
            key: 'llevar',
            render: (llevar) => (llevar ? '$1.00' : '$0.00')
        },
        {
            title: 'Total a Pagar',
            dataIndex: 'total',
            key: 'totalPay',
            render: (total, record) => `$${(total + (record.llevar ? 1 : 0)).toFixed(2)}`
        }
    ];

    return (
        <div>
            <h2>Ventas</h2>
            <div style={{ marginBottom: 20 }}>
                <RangePicker
                    format="YYYY-MM-DD"
                    onChange={handleDateChange} // Cambia la función de "onChange"
                    style={{ marginRight: 10 }}
                />
                <Button type="primary" onClick={() => handleSearch()}>Buscar</Button>
            </div>

            {noDataMessage && <div className="no-data-message">{noDataMessage}</div>}

            {showTable && (  // Mostrar la tabla solo si el estado showTable es true
                <Table
                    columns={columns}
                    dataSource={sales}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            )}
        </div>
    );
};

export default TotalSales;
