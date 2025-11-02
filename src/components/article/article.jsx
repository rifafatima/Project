import { useState } from "react";
import { articles } from "./data";
import "../../Home.css";
export default function Article() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <>
      {!selectedArticle && <div className="articles-list">
        <h1>Resources to help you understand better</h1>
        <div className="grid">
          {articles.map((a) => (
            <div key={a.id} className="article-card" onClick={() => setSelectedArticle(a)}>
              <h3>{a.title}</h3>
              <p>by {a.author}</p>
            </div>
          ))}
        </div>
      </div>}
      {selectedArticle &&       <div className="article-reader">
        <button className="back-btn" onClick={() => setSelectedArticle(null)}>← Back to Articles</button>
        <h2>{selectedArticle.title}</h2>
        <p><em>by {selectedArticle.author}</em></p>
      <hr />
      <p style={{ whiteSpace: "pre-line" }}>{selectedArticle.content}</p>
    </div>}
    </>
  );
}
