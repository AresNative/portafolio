import ReactDOM from 'react-dom/client'
import './services/firebase.js'
import './theme/index.css'
import App from './app'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.js'
ReactDOM.createRoot(document.getElementById('root')! as HTMLElement).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>,
)
