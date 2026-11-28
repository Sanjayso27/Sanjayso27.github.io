import React from "react";
import {
  FaBookOpen,
  FaChessKnight,
  FaCode,
  FaExternalLinkAlt,
  FaTv,
} from "react-icons/fa";
import "./Home.css";

const hobbies = [
  {
    title: "Reading",
    description: "Books, notes, and reviews",
    icon: FaBookOpen,
    links: [
      {
        label: "Goodreads",
        href: "https://www.goodreads.com/review/list/100755701-sanjay-sukumaran?ref=nav_mybooks&shelf=read",
      },
    ],
  },
  {
    title: "K-dramas",
    description: "My watchlist on MyDramaList",
    icon: FaTv,
    links: [
      {
        label: "MyDramaList",
        href: "https://mydramalist.com/dramalist/16975412",
      },
    ],
  },
  {
    title: "Chess",
    description: "Find me on the board",
    icon: FaChessKnight,
    links: [
      { label: "Lichess", href: "https://lichess.org/@/Sanjay422/all" },
      { label: "Chess.com", href: "https://www.chess.com/member/sanjay422" },
    ],
  },
  {
    title: "Competitive programming",
    description: "Problem-solving on Codeforces",
    icon: FaCode,
    links: [
      { label: "Codeforces", href: "https://codeforces.com/profile/Sanjay422" },
    ],
  },
];

const Home = () => (
  <main className="home-page">
    <div className="home-content">
      <section className="hero" aria-labelledby="personal-quote">
        <p className="hero-eyebrow">A PERSONAL REMINDER</p>
        <blockquote className="hero-quote" id="personal-quote">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          Fighting my bad habits and trying to be a better version of myself.
        </blockquote>
      </section>

      <section className="hobbies" aria-labelledby="hobbies-title">
        <div className="section-heading">
          <p className="section-eyebrow">OFF THE CLOCK</p>
          <h1 id="hobbies-title">Things I enjoy</h1>
        </div>

        <div className="hobby-grid">
          {hobbies.map((hobby) => {
            const Icon = hobby.icon;

            return (
              <article className="hobby-card" key={hobby.title}>
                <div className="hobby-icon" aria-hidden="true">
                  <Icon />
                </div>
                <h2>{hobby.title}</h2>
                <p>{hobby.description}</p>
                <div className="hobby-links">
                  {hobby.links.map((link) => (
                    <a
                      className="hobby-link"
                      href={link.href}
                      key={link.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {link.label}
                      <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  </main>
);

export default Home;
