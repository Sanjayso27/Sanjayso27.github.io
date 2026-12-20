import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import books from "../books.json";
import "./Books.css";

const getDateValue = (dateRead) => {
  const [year, month, day = 1] = dateRead.split("-").map(Number);
  return new Date(year, month - 1, day).getTime();
};

const formatDateRead = (dateRead) => {
  const [year, month, day] = dateRead.split("-").map(Number);
  const date = new Date(year, month - 1, day || 1);
  const options = day
    ? { month: "short", day: "numeric", year: "numeric" }
    : { month: "short", year: "numeric" };

  return new Intl.DateTimeFormat("en-US", options).format(date);
};

const formatRating = (rating) => {
  if (!Number.isFinite(rating)) return null;
  return `${rating.toFixed(rating % 1 === 0 ? 0 : 2).replace(/0$/, "")} / 5`;
};

const sortedBooks = [...books].sort(
  (first, second) => getDateValue(second.dateRead) - getDateValue(first.dateRead)
);

const stripBookMetadata = (markdown) => {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  if ((lines[0] || "").startsWith("# ")) lines.shift();
  while (lines.length > 0 && !lines[0].trim()) lines.shift();
  if ((lines[0] || "").startsWith("**Author:**")) lines.shift();
  while (lines.length > 0 && !lines[0].trim()) lines.shift();
  if ((lines[0] || "").startsWith("**Date read:**")) lines.shift();

  return lines.join("\n").trim();
};

const BookReview = ({ slug }) => {
  const [review, setReview] = useState({ status: "loading" });

  useEffect(() => {
    let current = true;
    setReview({ status: "loading" });

    fetch(`/reviews/${slug}.md`)
      .then((response) => {
        if (!response.ok) throw new Error(`Review request failed: ${response.status}`);
        return response.text();
      })
      .then((markdown) => {
        if (!current) return;
        const content = stripBookMetadata(markdown);
        const isEmptyTemplate = content === "Write your review here. *Markdown* works.";
        setReview(isEmptyTemplate ? { status: "empty" } : { status: "loaded", content });
      })
      .catch(() => {
        if (current) setReview({ status: "error" });
      });

    return () => {
      current = false;
    };
  }, [slug]);

  if (review.status === "loading") {
    return <p className="book-review-message">Loading review...</p>;
  }
  if (review.status === "error") {
    return <p className="book-review-message">Could not load this review.</p>;
  }
  if (review.status === "empty") {
    return <p className="book-review-message">Review coming soon.</p>;
  }

  return (
    <div className="book-review">
      <ReactMarkdown>{review.content}</ReactMarkdown>
    </div>
  );
};

const BookDetail = ({ book }) => (
  <main className="books-page book-page">
    <Link className="books-back-link" to="/Books">← All books</Link>
    <header className="book-detail-header">
      <p className="books-eyebrow">BOOK REVIEW</p>
      <h1>{book.title}</h1>
      <p className="book-author">{book.author}</p>
      <div className="book-detail-meta">
        <div className="book-date">
          <span>Read</span>
          <strong>{formatDateRead(book.dateRead)}</strong>
        </div>
        {book.rating != null && (
          <div className="book-rating">
            <span>Rating</span>
            <strong>{formatRating(book.rating)}</strong>
          </div>
        )}
      </div>
    </header>
    {book.reviewSlug ? (
      <BookReview slug={book.reviewSlug} />
    ) : (
      <p className="book-review-message">Review coming soon.</p>
    )}
  </main>
);

const Books = () => {
  const { slug } = useParams();

  if (slug) {
    const book = books.find((entry) => entry.slug === slug);
    if (!book) {
      return (
        <main className="books-page">
          <h1>Book not found</h1>
          <Link className="books-back-link" to="/Books">← All books</Link>
        </main>
      );
    }

    return <BookDetail book={book} />;
  }

  return (
    <main className="books-page">
      <header className="books-header">
        <p className="books-eyebrow">READING LOG</p>
        <h1>Books I've Read</h1>
        <p>My reading history, newest first.</p>
      </header>

      <ol className="book-list">
        {sortedBooks.map((book) => (
          <li className="book-row" key={book.slug}>
            <div className="book-details">
              <h2>
                <Link className="book-title-link" to={`/Books/${book.slug}`}>
                  {book.title}
                </Link>
              </h2>
              <p>{book.author}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
};

export default Books;
