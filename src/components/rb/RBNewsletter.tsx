import Container from "react-bootstrap/Container";


export default function RBNewsletter() {
    return (
        <section className="py-5 bg-light border-bottom">
          <Container>
            <p className="text-secondary mb-4">Bienvenido al sistema de usuarios y nómina.</p>
            <div style={{backgroundColor: "green" }}></div>
            <p className="text-secondary mb-4">Recuerda completar todos los campos antes de calcular.</p>
          </Container>
        </section>
      );
}