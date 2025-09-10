import { useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import Form from "react-bootstrap/Form";

export default function App() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("All");

useEffect(() => {
  fetch("/api/books")
    .then((res) => res.json())
    .then((data) => {
      console.log("Fetched books:", data);
      setBooks(data);
    })
    .catch((err) => console.error("Error fetching books:", err));
}, []);

  const filteredBooks = books.filter((book) => {
    if (filter === "BC") return book.releaseYear <= 0;
    if (filter === "AC") return book.releaseYear > 0;
    return true;
  });

  /*if (books.length === 0) {
    return <p>Loading or no books found</p>;
  }*/

  return (
    <div className="container mt-4">
      <h1>Books</h1>

      <Form className="mb-3">
        <div className="d-flex gap-3">
          <Form.Check
            type="radio"
            label="AC"
            name="period"
            checked={filter === "AC"}
            onChange={() => {
              console.log("Filter set to AC");
              setFilter("AC");
            }}
          />
          <Form.Check
            type="radio"
            label="BC"
            name="period"
            checked={filter === "BC"}
            onChange={() => {
              console.log("Filter set to BC");
              setFilter("BC");
            }}
          />
          <Form.Check
            type="radio"
            label="All"
            name="period"
            checked={filter === "All"}
            onChange={() => {
              console.log("Filter set to All");
              setFilter("All")
            }}
          />
        </div>
      </Form>
      
    </div>
  );
}
