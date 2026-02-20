import { useEffect, useState } from 'react'

export default function Home() {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => setArticles(data.articles || []))
  }, [])

  return (
    <div className="container">
      <h1>VALUED KICKS NEWS</h1>

      <div className="grid">
        {articles.map((article, index) => (
          <div key={index} className="card">
            <img src={article.image} alt={article.title} />
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <a href={article.url} target="_blank">Read More</a>
          </div>
        ))}
      </div>

      <div className="sticky-ad"></div>
    </div>
  )
}