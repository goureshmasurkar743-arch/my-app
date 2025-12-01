import { Routes, Route } from "react-router-dom";
import Home from "./new.jsx";
import About from "./About.jsx";
import WeatherApp from "./WeatherApp.jsx";
import Routing from "./Routing.jsx";

function App() {
  return (


    <div className="left-div" >
      <div className="div-2">
        <div> <WeatherApp /></div>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a" element={<About />} />
          <Route path="tum" element={<Routing />} />
        </Routes>
      </div>
      
       
    </div>

  );
}

export default App;