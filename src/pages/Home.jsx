import { useState } from "react";
import BookCard from "../components/BookCard";

function Home() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
    const data = await res.json();
    setBooks(data.docs);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <form onSubmit={searchBooks} className="flex items-center mb-6">
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border border-gray-300 p-3 rounded-l-md focus:outline-none"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-r-md font-semibold"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-center text-gray-500">Loading...</p>}

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {!loading && books.length > 0 && books.map((book) => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>

      {!loading && books.length === 0 && query && (
        <p className="text-center text-gray-500 mt-6">No books found.</p>
      )}
    </div>
  );
}

export default Home;
