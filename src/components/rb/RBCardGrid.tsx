import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function RBCardGrid() {
  return (
    <Container className="py-4">
      <h2 className="h4 fw-bold mb-3"></h2>

      <Row className="g-3">
        {[1, 2, 3].map((n) => (
          <Col key={n} md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Usuarios</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}