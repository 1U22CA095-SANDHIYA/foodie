import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem('food-orders');
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    useEffect(() => {
        localStorage.setItem('food-orders', JSON.stringify(orders));
    }, [orders]);

    const placeOrder = (orderDetails) => {
        const newOrder = {
            id: '#ORD-' + Math.floor(Math.random() * 100000),
            date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
            status: 'Preparing',
            ...orderDetails
        };

        // Add new order to start of list
        setOrders(prev => [newOrder, ...prev]);
        return newOrder.id; // Return ID for confirmation
    };

    return (
        <OrderContext.Provider value={{ orders, placeOrder }}>
            {children}
        </OrderContext.Provider>
    );
};
