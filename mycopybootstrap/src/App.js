
import Logins from './components/login';
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Navbar from './components/navbar';
import Dashboard from './components/dashboard';
function App() {
  return (
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Logins/>}/>   
      <Route path='/nav' element={<Navbar/>}/>   
      <Route path='/dashBoard' element={<Dashboard/>}/>
      </Routes> 
     </BrowserRouter>
  );
}

export default App;
