// useState() = 

// useRef() = "use Reference" Does not cause renderes when its value changes,
//            When you want a component to "remember" some information,
//            but you don't want that information to trigger new renders

//            1. Accessing/interaction with DOM elements
//            2. Hanadling Focus, Animations, and Transitions
//            3. Managin Timers and intervals
import React, {useState, useEffect, useRef} from 'react';
import Component from './Component.jsx';

function App() {

  return (
    <>
      <Component/>
    </>
  )
}

export default App
