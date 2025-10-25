import PropTypes from "prop-types";

function UserGreeting(props) {

    // another way of conditional rendering instead of ternary operator
    const welcomeMessage = <h2 className="welcome-message"> Welcome {props.username} </h2>
    const loginPrompt = <h2 className="login-prompt"> Please log in to continue </h2>
    
    // this part is conitional rendering
    // displaying different content based on the value of isLoggedIn prop
    return (props.isLoggedIn ? 
        welcomeMessage :
        loginPrompt
    );
}

// good practice to define prop types
UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
}

UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
}

export default UserGreeting