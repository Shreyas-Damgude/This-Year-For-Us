import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { SkipLink } from './components/common/SkipLink'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SkipLink />
    <App />
  </React.StrictMode>,
)
