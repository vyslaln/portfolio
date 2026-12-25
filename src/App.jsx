// Sayfa geçişleri | Page routing
import { Routes, Route } from 'react-router';

// Sayfalar | Pages
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';

// Ana component, site buradan başlar | Root component, the site starts here
function App(){
  return(
    <div className="bg-wall min-h-screen">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/hakkimda' element={<About />} />
      </Routes>
    </div>
    
  )
}

export default App;