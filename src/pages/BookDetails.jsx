import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    async function fetchBook() {
      const res = await fetch(`https://openlibrary.org/works/${id}.json`);
      const data = await res.json();
      setBook(data);
    }
    fetchBook();
  }, [id]);

  if (!book) return <p className="text-center">Loading...</p>;

  const coverUrl = book.covers
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : "https://via.placeholder.com/200x300?text=No+Cover";

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-indigo-600 hover:underline mb-4 inline-block">
        ← Back to Search
      </Link>

      <div className="bg-white shadow rounded-2xl p-6 flex flex-col sm:flex-row">
        <img
          src={coverUrl}
          alt={book.title}
          className="w-48 h-72 object-cover rounded-lg mb-4 sm:mb-0 sm:mr-6"
        />
        <div>
          <h2 className="text-2xl font-bold mb-2">{book.title}</h2>
          <p className="text-gray-700 mb-2">
            {book.description
              ? typeof book.description === "string"
                ? book.description
                : book.description.value
              : "No description available."}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Subjects: {book.subjects ? book.subjects.join(", ") : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
