import React, { useState } from 'react';
import { DatePicker, Button, Table, message, Card } from 'antd';
import apiClient from '../utils/axiosConfig';  // Asegúrate de tener configurado Axios
import moment from 'moment';

const { RangePicker } = DatePicker;

const PurchaseListByDate = () => {
    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(false);
    const [noDataMessage, setNoDataMessage] = useState('');
    const [selectedDates, setSelectedDates] = useState(null);  // Estado para las fechas seleccionadas
    const [showTable, setShowTable] = useState(false);  // Estado para controlar la visibilidad de la tabla

    // Función para actualizar las fechas seleccionadas
    const handleDateChange = (dates) => {
        setSelectedDates(dates);
    };

    // Función para realizar la búsqueda cuando se hace clic en "Buscar"
    const handleSearch = async (dates = selectedDates) => {
        if (!dates || dates.length !== 2) {
            message.error('Por favor selecciona un rango de fechas válido.');
            setPurchases([]);
            setShowTable(false);
            return;
        }

        const startDate = dates[0].format('YYYY-MM-DD');
        const endDate = dates[1].format('YYYY-MM-DD');

        setLoading(true);

        try {
            const response = await apiClient.get('/api/purchases/by-dates', {
                params: { startDate, endDate }
            });

            if (response.data.length === 0) {
                setNoDataMessage('No se encontraron compras para el rango de fechas seleccionado.');
                setPurchases([]);
                setShowTable(false);
            } else {
                setPurchases(response.data);
                setNoDataMessage('');
                setShowTable(true);
            }
        } catch (error) {
            message.error('Error al obtener las compras. Inténtalo de nuevo.');
            console.error('Error al obtener las compras:', error);
            setShowTable(false);
        }

        setLoading(false);
    };

    const columns = [
        {
            title: 'Fecha de Compra',
            dataIndex: 'purchaseDate',
            key: 'purchaseDate',
            render: (text) => moment(text).format('DD/MM/YYYY'),
        },
        {
            title: 'Proveedor',
            dataIndex: 'supplier',
            key: 'supplier',
        },
        {
            title: 'Producto',
            dataIndex: 'product',
            key: 'product',
        },
        {
            title: 'Cantidad',
            dataIndex: 'quantity',
            key: 'quantity',
        },
        {
            title: 'Costo Unitario',
            dataIndex: 'unitPrice',
            key: 'unitPrice',
            render: (price) => `$${price.toFixed(2)}`,
        },
        {
            title: 'Costo Total',
            dataIndex: 'totalCost',
            key: 'totalCost',
            render: (total) => `$${total.toFixed(2)}`,
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Card title="Buscar Compras" style={{ width: 600, margin: '0 auto' }}>
                <div style={{ marginBottom: 20 }}>
                    <RangePicker
                        format="YYYY-MM-DD"
                        onChange={handleDateChange}  // Almacenar las fechas seleccionadas
                        style={{ marginRight: 10 }}
                    />
                    <Button type="primary" onClick={() => handleSearch()}>Buscar</Button>
                </div>
            </Card>

            {noDataMessage && <div className="no-data-message">{noDataMessage}</div>}

            {showTable && (  // Mostrar la tabla solo si hay datos para mostrar
                <Table
                    columns={columns}
                    dataSource={purchases}
                    rowKey="id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                    style={{ marginTop: 20 }}
                />
            )}
        </div>
    );
};

export default PurchaseListByDate;
