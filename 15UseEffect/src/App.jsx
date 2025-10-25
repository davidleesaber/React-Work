// useEffct() = React hook that tell React, DO SOME CODE WHEN (choose one):
//            1. This component re-renders, When a component updates and 
//                    displays again because something changed 
//                    (state, props, parent re-rendered)
//            2. This component mounts(When a component first appears 
//                    on the page, its initial render)
//            3. The state of a value

// useEffect(function, [dependencies])

// 1. useEffect(() => {})  runs after every re-render
// 2. useEffect(() => {}, [])  runs only on mount 
// 3. useEffect(() => {}, [value]) // runs on mount + when value changes

// Uses
// event listeners
// dom manipulation
// subcriptions (real-time updates)
// fetching data from an API
// Clean up when a componenet unmounts

import Component from "./Component.jsx"
import Component2 from "./Component2.jsx"
function App() {

  return (
    <>
      <Component2/>
    </>
  )
}

export default App
