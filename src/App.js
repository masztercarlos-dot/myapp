import logo from './logo.svg';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import './App.css';
import Firstcomponent from './components/Firstcomponents';
import Taskcomponent from './components/Faskcomponetnt';
import Recapday1 from './components/Recapday1';
import Productscomponent from './components/Productscomponet';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Fifthcomponent from './components/Fifthcomponent';

function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      <header className="App-header">
        <h1> introduction to ReactJS</h1>
      </header>
      
    {/* nav links goes here */}
    <nav>
      <Link to="/first">First component</Link><br/>
      <Link to="/second">Second components</Link><br/>
      <Link to="/third">Third components</Link><br/>
      <Link to="/recap">Recap day1</Link><br/>
      <Link to ="task">task components</Link><br/>
      <Link to ="products">Products components</Link><br/>
      <Link to ="/fourth">Fourth Component</Link><br/>
      <Link to ="/fifth">fifth Component</Link>
    </nav>
    <Routes>
      <Route path="/first" element={<Firstcomponent/>} />
      <Route path="/second" element={<Secondcomponent/>}/>
      <Route path ="/third" element={<Thirdcomponent/>}/>
      <Route path="/recap" element={<Recapday1/>}/>
      <Route path="/task" element={<Taskcomponent/>}/>
      <Route path="/products" element={<Productscomponent/>}/>
      <Route path ="/fourth" element={<Fourthcomponent/>}/>
      <Route path ="/fifth" element={<Fifthcomponent/>}/>
    </Routes>

      
      
    </div>
    </BrowserRouter>
  );
}

export default App;
