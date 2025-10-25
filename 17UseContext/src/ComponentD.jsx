import React, { useContext} from 'react';
// we have to import UserContext from where we create it
import { UserContext } from './ComponentA.jsx';

function ComponentD() {

    // we now can get "user" from ComponentA by doing this
    const user = useContext(UserContext);

    return (
        <div className="box">
            <h1>
                ComponentD
            </h1>
            <h2>{`Bye ${user}`}</h2>
        </div>
    );

}

export default ComponentD