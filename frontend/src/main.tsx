import { createRoot } from 'react-dom/client'
// Temporariamente sem providers para isolar erro de hooks

import './index.css'
import App from './App.tsx'

// const queryClient = new QueryClient()
// const router = createBrowserRouter([
//   { path: '/', element: <App /> },
// ])

createRoot(document.getElementById('root')!).render(
  <App />
)
