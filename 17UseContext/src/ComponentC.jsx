import ComponentD from "./ComponentD.jsx";
import React, { useContext} from 'react';
// we have to import UserContext from where we create it
import { UserContext } from './ComponentA.jsx';

function ComponentC() {
    const user = useContext(UserContext);

    return (
        <div className="box">
            <h1>
                ComponentC
                <ComponentD/>
            </h1>
            <h2>{`hello again: ${user}`}</h2>
        </div>
    );

}

export default ComponentC