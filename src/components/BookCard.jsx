import { Link } from "react-router-dom";

function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <Link to={`/book/${book.key.replace("/works/", "")}`}>
      <div className="bg-white shadow rounded-2xl p-4 hover:shadow-lg transition">
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-64 object-cover rounded-lg mb-3"
        />
        <h3 className="text-lg font-semibold">{book.title}</h3>
        <p className="text-sm text-gray-600">
          {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
        </p>
        <p className="text-xs text-gray-500">
          First published: {book.first_publish_year || "N/A"}
        </p>
      </div>
    </Link>
  );
}

export default BookCard;
