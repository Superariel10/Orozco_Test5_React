import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import { useState } from 'react';

export default function SueldoRB() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [num3, setNum3] = useState(0);
    const handleSubmit = (e:any) => {
    e.preventDefault();
    alert(`Sueldo Neto: ${(num1+num2-num3)}`);}
  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Calculadora de Sueldo Neto</h1>
      <Card className="shadow-sm">
        <Card.Body>
          <ul className="mb-0">
          <form onSubmit={handleSubmit}>
            <input
            type="number"
            placeholder="Sueldo basico"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value))}
            />
            <div style={{backgroundColor: "green" }}></div>
            <input
            type="number"
            placeholder="Primas"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
            />
            <div style={{backgroundColor: "green" }}></div>
            <input
            type="number"
            placeholder="Deducciones"
            value={num3}
            onChange={(e) => setNum3(Number(e.target.value))}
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