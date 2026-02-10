import './App.css'
import {Routes, Route} from 'react-router'
import Home from './Pages/Home'

function App() {
return(
  <>
  <div className="min-w-screen min-h-screen">
    <Routes>
      <Route path='/' element={<Home />} />
    </Routes>
  </div>
  
  </>
)
}
export default App
