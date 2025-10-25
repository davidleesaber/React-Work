import ComponentB from "./ComponentB.jsx";
import React, {useState, createContext} from 'react';

// PORVIDER COMPONENT
// 1. Import {createContext} ffrom 'react';
// 2. export const MyContext = createContext();
// 3. <MyContext.Provider value={value}>
//      <Child/>
//    </MyContext.Provider>

// CONSUMER COMPONENTS
// 1. import React, {useContext} from 'react';
//    import {MyContext} from './ComponentA';
// 2. const value = useContext(MyContext);

export const UserContext= createContext();

function ComponentA() {

    // create a state variable
    const [user, setUser] = useState("David");



    return (
        <div className="box">
            <h1>
                ComponentA
                {/* wrap the child component, ComponentB with MyContext.
                    Now the ComponentB through D all knows user*/}
                <UserContext.Provider value={user}>
                    <ComponentB/>
                </UserContext.Provider>
            </h1>
            <h2>{`Heloo ${user}`}</h2>
        </div>
    );

}

export default ComponentA