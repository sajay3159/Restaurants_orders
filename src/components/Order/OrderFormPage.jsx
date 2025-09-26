import { useState } from "react";
import { Container, Form, Button, Toast, Card } from "react-bootstrap";
import * as Yup from "yup";

const orderSchema = Yup.object().shape({
  id: Yup.string().required("Unique ID is required"),
  dish: Yup.string().required("Dish is required"),
  table: Yup.string().required("Table selection is required"),
  price: Yup.number()
    .typeError("Price must be a number")
    .positive("Price must be positive")
    .required("Price is required"),
});

const OrderFormPage = (props) => {
  const [formData, setFormData] = useState({
    id: "",
    dish: "",
    table: "",
    price: "",
  });
  const [touched, setTouched] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleChange = (event) => {
    const { id, value } = event.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleBlur = (event) => {
    const { id } = event.target;
    setTouched((prev) => ({ ...prev, [id]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const isValid = await orderSchema.isValid(formData);

    if (isValid) {
      props.addOrder(formData);
      setFormData({ id: "", dish: "", table: "" });
      setTouched({});
      setShowSuccess(true);
    } else {
      setShowError(true);
    }
  };

  return (
    <Container className="mb-5 d-flex justify-content-center">
      <Card style={{ width: "500px", padding: "20px" }}>
        <h3 className="text-center mb-3">Add Order</h3>
        <Form onSubmit={handleSubmit} noValidate>
          <Form.Group className="mb-3" controlId="id">
            <Form.Label>Unique ID</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter unique ID"
              value={formData.id}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.id && !formData.id}
            />
            <Form.Control.Feedback type="invalid">
              Please enter unique ID
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="price">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter price"
              value={formData.price || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.price && !formData.price}
            />
            <Form.Control.Feedback type="invalid">
              Please enter a valid price
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="dish">
            <Form.Label>Choose Dish</Form.Label>
            <Form.Control
              type="text"
              placeholder="Dish name"
              value={formData.dish}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.dish && !formData.dish}
            />
            <Form.Control.Feedback type="invalid">
              Please enter a dish
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4" controlId="table">
            <Form.Label>Choose Table</Form.Label>
            <Form.Select
              value={formData.table}
              onChange={handleChange}
              onBlur={handleBlur}
              isInvalid={touched.table && !formData.table}
              id="table"
            >
              <option value="">Select table</option>
              <option value="Table 1">Table 1</option>
              <option value="Table 2">Table 2</option>
              <option value="Table 3">Table 3</option>
              <option value="Table 4">Table 4</option>
              <option value="Table 5">Table 5</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              Please select a table
            </Form.Control.Feedback>
          </Form.Group>

          <div className="d-grid">
            <Button type="submit">Add Order</Button>
          </div>
        </Form>

        {/* Toasts */}
        <Toast
          show={showSuccess}
          onClose={() => setShowSuccess(false)}
          delay={3000}
          autohide
          bg="success"
          style={{ position: "fixed", top: 20, right: 20, zIndex: 9999 }}
        >
          <Toast.Body className="text-white">
            Order added successfully!
          </Toast.Body>
        </Toast>

        <Toast
          show={showError}
          onClose={() => setShowError(false)}
          delay={3000}
          autohide
          bg="danger"
          style={{ position: "fixed", top: 20, right: 20, zIndex: 9999 }}
        >
          <Toast.Body className="text-white">
            Please fill all required fields!
          </Toast.Body>
        </Toast>
      </Card>
    </Container>
  );
};

export default OrderFormPage;
