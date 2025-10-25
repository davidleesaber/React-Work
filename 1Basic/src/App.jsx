import Header from "./Header.jsx"
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";

function App() {
  {/* We are only allow to return a single component(by
    design of the return statements), so tp bypass it
    we can put the components inside a single enclosing 
    tag <> </>, this empty tag set is known as a fragment*/}
  return (
      <>
        <Header />
        <Food />
        <Food />
        <Footer />
      </>
  );
}

{/* So in the end of this tutorial we created many componenets.
  A component is a section of resuable jsx cod, it is html liek code
  that can contain javascript inside of it.
  */}
export default App
