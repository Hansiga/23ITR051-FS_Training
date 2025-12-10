import {useState} from 'react';
import Home from './home.jsx';
import './App.css';
import Greetings from './Greetings.jsx';
import Counter from './Counter.jsx';
import Slide from './Slide.jsx';

function App() {
  return(
  <>
    <Home />
    <Greetings name="Hansi" />
    <Counter />
    <Slide />

    <div className='App'>
      <h1>Hellooo</h1>
    </div>
  </>
  );
}

export default App;
