// props = read-only properites that are shared between components.
//         A parent component can send data to a child component
//         <Component key=value /> We can send a child component
//         individual values so they are all unique

import Student from './Student.jsx'

function App() {

  return (
    <>
      {/* because 30 is not a literal, we use curly bracse */}
      <Student name="Spongebob" age={30} isStudent={true}/>
      <Student name="Patrick" age={42} isStudent={false}/>
      <Student name="Squidward" age={50} isStudent={false}/>
      <Student name="Sandy" age={27} isStudent={true}/>
      <Student />
    </>
  )
}

export default App
