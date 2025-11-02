import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Survey from './components/test/survey.jsx'
import Article from './components/article/article.jsx'
import Home from './Home.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="article" element={<Article />} />
          <Route path="survey" element={<Survey />} />
        </Route>

        </Routes>
    </BrowserRouter>
  </StrictMode>,
)
