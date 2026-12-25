// Sayfa geçişleri | Page routing
import { Routes, Route } from 'react-router';

// Sayfalar | Pages
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';

// Ortak düzen | Shared layout
import Layout from './components/Layout.jsx';

// Ana component, site buradan başlar | Root component, the site starts here
function App(){
  return(
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/hakkimda' element={<About />} />
        </Route>
      </Routes>
  )
}

export default App;