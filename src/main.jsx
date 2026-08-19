import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'

// Prevent browser from remembering the previous scroll position
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

// Always start the website at the top
window.scrollTo(0, 0)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)