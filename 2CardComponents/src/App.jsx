import Card from './card.jsx'


{/* So this tutorial will be on card components, fairly popular with react
  applications. Typical have a picture title and component*/}

{/* Remember if we can to return multiple elements, need to wrap in a
  fragment <></> */}
function App() {
    return (
        <>
            <Card />
            <Card />
            <Card />
        </>
    );
}

export default App
