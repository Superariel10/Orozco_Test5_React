import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import { useState, useDeferredValue } from 'react';

const datos = Array.from({ length: 20 }, (_, i) => ({ foto: i, edad: i , id: i, nombre: `Nombre ${i}` }));

export default function UsuariosRB() {
    const [filtro, setFiltro] = useState("");
    const filtroLento = useDeferredValue(filtro);
  
    const filas = datos.filter(d => d.nombre.includes(filtroLento));

  return (
    <Container className="py-4">
      <h1 className="h3 fw-bold mb-3">Listado de Usuarios (API)</h1>
      <Card className="shadow-sm">
        <Card.Body>
          <ul className="mb-0">
          <>
          <p>https://rickandmortyapi.com/api/character</p>
          <p>Filtrar por edad minima:</p>
          <input type="text" value={filtro} onChange={e => setFiltro(e.target.value)}/>
          <button type = "submit">Filtrar</button>
          <table>
          <thead>
            <tr><th>Foto</th><th>ID</th><th>Nombre</th><th>Edad</th></tr>
          </thead>
            <tbody>
            {filas.slice(1, 50).map(f => (
                <tr key={f.id}><td>{f.foto}</td><td>{f.id}</td><td>{f.nombre}</td><td>{f.edad}</td></tr>
                ))}
            </tbody>
          </table>
          </>
          </ul>
        </Card.Body>
      </Card>
    </Container>
  );
}