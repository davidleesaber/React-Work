import ComponentC from "./ComponentC.jsx";

function ComponentB() {
    return (
        <div className="box">
            <h1>
                ComponentB
                <ComponentC/>
            </h1>
        </div>
    );

}

export default ComponentB