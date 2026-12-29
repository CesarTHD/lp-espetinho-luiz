import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/knewave/400.css'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/700.css'
import '@fontsource/barlow-condensed/700.css'
import './styles/index.css'
import './styles/cardapio.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
