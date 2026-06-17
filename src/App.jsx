import { BrowserRouter } from 'react-router-dom'
import DashboardLayout from './components/layout/DashboardLayout'

function App() {
  return (
    <BrowserRouter>
      <DashboardLayout />
    </BrowserRouter>
  )
}

export default App