import Container from "react-bootstrap/Container";
import Carousel from "react-bootstrap/Carousel";

export default function RBCarousel() {
  return (
    <section className="py-4 border-bottom">
      <Container>
        <h2 className="h4 fw-bold mb-3"></h2>

        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100 rounded"
              src="https://fastly.picsum.photos/id/1025/800/300.jpg?hmac=INrwuXgsCcXGoM8h2BO95lk5MNOhJzLvwAR1Z5uY6bk"
              alt="Slide 1"
            />
            <Carousel.Caption>
              <h5 className="fw-bold"></h5>
              <p></p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 rounded"
              src="https://fastly.picsum.photos/id/1043/800/300.jpg?hmac=OqZGTu-CbncvemdkfDdwYMl1IWH0um-98JM3p5lk1gY"
              alt="Slide 2"
            />
            <Carousel.Caption>
              <h5 className="fw-bold"></h5>
              <p></p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 rounded"
              src="https://fastly.picsum.photos/id/1015/800/300.jpg?hmac=yatRZEbTem0rTAJH4Uii2F3EOvTKo-aGYMO5Yg7pQy0"
              alt="Slide 3"
            />
            <Carousel.Caption>
              <h5 className="fw-bold"></h5>
              <p></p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>
    </section>
  );
}