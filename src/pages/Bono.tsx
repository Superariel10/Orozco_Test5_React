import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import { useState } from 'react';

export default function BonoRB() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const handleSubmit = (e:any) => {
      e.preventDefault();
      alert(`Bono Vacacional: ${(num1*num2)}`);}
  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Bono Vacacional</h1>
      <Card className="shadow-sm">
        <Card.Body>
          <ul className="mb-0">
          <form onSubmit={handleSubmit}>
            <input
            type="number"
            placeholder="Sueldo diario"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value))}
            />
            <div style={{backgroundColor: "green" }}></div> 
            <input
            type="number"
            placeholder="Bono"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
            />
            <div style={{backgroundColor: "green" }}></div>
            <button type = "submit">Calcular</button>      
            </form>
          </ul>
        </Card.Body>
      </Card>
    </Container>
  );
}