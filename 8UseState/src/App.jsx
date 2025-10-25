// React hook = Its a special function that allows functional components
// to use React features without writing class components
// (useState, useEffect, useContext, useRef, useReducer, ..etc)

// use State = A react hook that allows the creation of a stateful
// variable AND a setter function to update its value in the Virtual 
// DOM [name, setName]

import MyComponent from "./myComponent.jsx"
import Counter from "./Counter.jsx"

function App() {

  return (
    <>
      <MyComponent />
      <Counter />
    </>
  )
}

export default App
