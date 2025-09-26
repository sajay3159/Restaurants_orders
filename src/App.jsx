import { Container } from "react-bootstrap";
import { useState, useEffect } from "react";
import OrderFormPage from "./components/Order/OrderFormPage";
import OrderListPage from "./components/Order/OrderListPage";

function App() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  const addOrder = (newOrder) => {
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  const deleteOrder = (id) => {
    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <Container style={{ minHeight: "100vh", marginTop: "20px" }}>
      <h1 className="text-center mb-4">Waiter Order App</h1>
      <OrderFormPage addOrder={addOrder} />
      <OrderListPage orders={orders} deleteOrder={deleteOrder} />
    </Container>
  );
}

export default App;
