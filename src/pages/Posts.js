import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import reviews from "../reviews.json";
import "./Posts.css";

const Review = ({ slug }) => {
  const [text, setText] = useState("Loading...");

  useEffect(() => {
    let current = true;
    fetch(`/reviews/${slug}.md`)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.text();
      })
      .then((body) => current && setText(body))
      .catch(() => current && setText("Could not load this review."));
    return () => {
      current = false;
    };
  }, [slug]);

  return (
    <>
      <Link to="/Blogs">← All reviews</Link>
      <ReactMarkdown>{text}</ReactMarkdown>
    </>
  );
};

const Posts = () => {
  const { slug } = useParams();

  return (
    <main className="reviews">
      {slug ? (
        <Review key={slug} slug={slug} />
      ) : (
        <>
          <h1>Book Reviews</h1>
          <ul>
            {reviews.map((r) => (
              <li key={r.slug}>
                <Link to={`/Blogs/${r.slug}`}>{r.title}</Link> ({r.date})
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
};

export default Posts;
