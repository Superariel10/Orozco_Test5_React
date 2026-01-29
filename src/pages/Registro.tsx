import { useState } from 'react';
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";

export default function RegistroRB() {
    const [letra1, setLetra1] = useState("");
    const [num2, setNum2] = useState(0);
    const [letra3, setLetra3] = useState("");
    const handleSubmit = (e:any) => {
    e.preventDefault();
    alert(`Registrado: Nombre: ${letra1}, Edad: ${num2}, Cargo: ${letra3}`);}
  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Registro de Usuario</h1>
      <Card className="shadow-sm">
        <Card.Body>
          <ul className="mb-0">
          <form onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="Nombre"
            value={letra1}
            onChange={(e) => setLetra1(e.target.value)}
            />
            <div style={{backgroundColor: "green" }}></div>
            <input
            type="number"
            placeholder="Edad"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
            />
            <div style={{backgroundColor: "green" }}></div>
            <input
            type="text"
            placeholder="Cargo"
            value={letra3}
            onChange={(e) => setLetra3(e.target.value)}
            />
            <div style={{backgroundColor: "green" }}></div>
            <button type = "submit">Registrar</button>      
           </form>
          </ul>
        </Card.Body>
      </Card>
    </Container>
  );
}