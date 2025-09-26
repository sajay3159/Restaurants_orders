import { Table, Button, Card, Container } from "react-bootstrap";

const OrderListPage = (props) => {
  const tables = ["Table 1", "Table 2", "Table 3", "Table 4", "Table 5"];

  return (
    <Container className="d-flex flex-column gap-4">
      {tables.map((table) => {
        const tableOrders = props.orders.filter((item) => item.table === table);
        return (
          <Card key={table} className="p-3">
            <h5>
              {table} - Total Orders: {tableOrders.length}
            </h5>
            {tableOrders.length > 0 ? (
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Dish</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tableOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.dish}</td>
                      <td>${order.price}</td>
                      <td>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => props.deleteOrder(order.id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <p>No orders yet</p>
            )}
          </Card>
        );
      })}
    </Container>
  );
};

export default OrderListPage;
