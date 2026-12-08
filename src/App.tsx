import { Routes,Route } from "react-router";
import HomePage from "./page/homePage";
import HallDetailsPage from "./page/hallDetailPage";

function App() {
  return (
    <Routes>
    <Route  path="/" element={<HomePage/>}/>
    <Route path="/halls/:id" element={<HallDetailsPage/>}/>
   </Routes>
    
  )
}

export default App
