import logo from './logo.svg';
import './App.css';
import Firstcomponent from './components/Firstcomponents';
import Taskcomponent from './components/Faskcomponetnt';
import Recapday1 from './components/Recapday1';
import Productscomponent from './components/Productscomponet';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1> introduction to ReactJS</h1>
      </header>
      <h2>About </h2>
      <p>I am who i am in the name of God am alive so dont bother to know more about me coz am fine, i am actualy very exited coz i know that God is with me an that he keeps me safe all the days of my life</p>
      <h3>education </h3>
      <p>i habe studied at modcom and now am happy that i am geting to learn more skills in programing and sooner or maybe later i may become one of the pilots to singapore so be my guest </p>
      <h4>progress </h4>
      <p>so far so good i have gotten to learn how to create a website of my own and so manythings that i never knew how to do so i can use python and js and css and also more things that i never knew how to do</p>
      <Firstcomponent/>
      <Taskcomponent/>
      <Recapday1/>
      <Productscomponent/>
      <Secondcomponent/>
      <Thirdcomponent/>
    </div>
  );
}

export default App;
