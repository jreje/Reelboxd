import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SignInPage from './components/signin/SignInPage'
import { Variable } from 'lucide-react'
import SignUpPage from './components/signin/SignUpPage'

function NotFoundPage() {
  return <h1>Page not found.</h1>;
}
const routes = {
  '/': App,
  '/signin': SignInPage,
  '/signup': SignUpPage
  // For any new page (.jsx) you want to render, add it to this routes variable
  // Example - '/newpage': NewPage
}

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const Page = routes[pathname] || NotFoundPage;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
