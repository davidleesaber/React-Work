// updater function = A function passed as an argument to setState()
// usually ex. setYear(year + 1), normally representted as 
// an arrow function 
// Allow for safe updates based on previous state
// Used with multiple state updates and asynchronous functions
// it is good practice to use updater functions
import Counter from './Counter.jsx'

function App() {


  return (
    <>
      <Counter/>
    </>
  )
}

export default App
