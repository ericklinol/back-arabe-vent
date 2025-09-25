import React, { useState } from 'react';
import { Form, Input, Button, InputNumber, message, Card } from 'antd';
import apiClient from '../utils/axiosConfig';  // Importa la configuración de Axios

const PurchaseEntryForm = () => {
    const [purchases, setPurchases] = useState([]);
    const [form] = Form.useForm(); // Crear la referencia del formulario

    // Esta función enviará los datos del formulario al backend para registrar la compra
    const handleFinish = async (values) => {
        try {
            const totalCost = values.quantity * values.unitPrice;

            const newPurchase = {
                ...values,
                totalCost,
            };

            // Enviar los datos al backend
            const response = await apiClient.post('/api/purchases', newPurchase);

            // Si la respuesta es exitosa, actualizamos el estado local y mostramos un mensaje
            setPurchases([...purchases, response.data]);
            message.success('Compra registrada con éxito');

            // Limpiar los datos del formulario
            form.resetFields();  // Limpiar el formulario
        } catch (error) {
            message.error('Error al registrar la compra. Intenta de nuevo.');
            console.error('Error al registrar la compra:', error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <Card title="Formulario de Ingreso de Compras" style={{ width: 600, margin: '0 auto' }}>
                <Form form={form} onFinish={handleFinish} layout="vertical">  {/* Asociar el formulario */}
                    <Form.Item
                        name="supplier"
                        label="Proveedor"
                        rules={[{ required: true, message: 'Por favor ingrese el nombre del proveedor' }]}
                    >
                        <Input placeholder="Nombre del proveedor" />
                    </Form.Item>

                    <Form.Item
                        name="product"
                        label="Producto"
                        rules={[{ required: true, message: 'Por favor ingrese el nombre del producto' }]}
                    >
                        <Input placeholder="Nombre del producto" />
                    </Form.Item>

                    <Form.Item
                        name="quantity"
                        label="Cantidad"
                        rules={[{ required: false, message: 'Por favor ingrese la cantidad' }]}
                    >
                        <InputNumber min={1} placeholder="Cantidad" style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="unitPrice"
                        label="Costo Unitario"
                        rules={[{ required: false, message: 'Por favor ingrese el costo unitario' }]}
                    >
                        <InputNumber
                            min={0.01}
                            step={0.01}
                            placeholder="Costo unitario"
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Registrar Compra
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Card title="Compras Registradas" style={{ width: 600, margin: '20px auto' }}>
                {purchases.length > 0 ? (
                    <ul>
                        {purchases.map((purchase, index) => (
                            <li key={index}>
                                {purchase.quantity} x {purchase.product} a {purchase.supplier} | Costo Total: ${purchase.totalCost.toFixed(2)}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No se han registrado compras.</p>
                )}
            </Card>
        </div>
    );
};

export default PurchaseEntryForm;
