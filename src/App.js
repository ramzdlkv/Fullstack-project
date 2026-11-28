import {Route, Routes, Link} from "react-router-dom";
import './App.css';
import ProductList from "./components/ProductList";
import About from "./components/About";
import ProductPage from "./components/ProductPage";
import Registration from "./components/Registration";
import Authorization from "./components/Authorization";

function App() {
  return (
    <div className="App">
      <header>
        <div className='logo'></div>
        <div className='navigation'>
          <a>Home</a>
          <a href="about">About</a>
          <a>Contacts</a>
          <a href="authorization">Authorization</a>
          <a href="registration" >Registration</a>
        </div>
        <div className='btns_header'></div>
      </header>

      <main>
          <Routes>
            <Route  path="/" element={<ProductList/>} />
            <Route  path="/about" element={<About/>} />
            <Route  path="/authorization" element={<Authorization/>} />
            <Route  path="/registration" element={<Registration/>} />
            <Route  path="/product/:id" element={<ProductPage/>} />
          </Routes>
      </main>

    </div>
  );
}

export default App;
