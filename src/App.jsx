import Home from './page/Home';
import About from './page/About';
import Shop from './page/Shop';
import ShopSingle from './page/ShopSingle';
import { Route, Router, Routes } from 'react-router-dom';
import { MainLayout } from './layout';

function App() {
  return (
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ShopSingle />} />
        </Route>
      </Routes>
  );
}

export default App;