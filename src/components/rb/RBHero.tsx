import Container from "react-bootstrap/Container";


export default function RBHero() {
  return (
    <section className="py-5 bg-light border-bottom">
      <Container>
        <h1 className="display-6 fw-bold mb-2">Bienvenido a Mi App!</h1>
        <p className="text-secondary mb-4">Aplicación de ejemplo usando Bootstrap que simula un frontend para migrar a React + Ant Design.</p>
      </Container>
    </section>
  );
}