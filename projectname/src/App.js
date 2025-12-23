import { Card, Container } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "John"; // leave empty "" to show "Hello, there!"

function App() {
  return (
    <Container className="mt-5">
      <Card className="mx-auto shadow" style={{ width: "22rem" }}>
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="text-center mt-4">
        {firstName ? (
          <>
            <h3>Hello, {firstName}!</h3>
            <img
              src="https://via.placeholder.com/150"
              alt="welcome"
              className="rounded-circle mt-2"
            />
          </>
        ) : (
          <h3>Hello, there!</h3>
        )}
      </div>
    </Container>
  );
}

export default App;
