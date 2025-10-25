
// in order for this component to accept props, we need to pass in props,
// props is a javaScript object that holds key-value pairs

// propTypes = a mechanism that ensures  that the passed value
//             is of the correct datatype
//             age: PropTypes.number

// defaultPropes = default value for props in case they are not
//                passed in by the parent component
//                name: 'Guest"

import PropTypes from 'prop-types'

function Student(props) {
    return  (
        <div className="student"> 
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            {/* Since booleans dont get displayed we can
            use a ternary operator to help display */}
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>
        </div>
    )
}

// assigning tpes to all attributes
// good practice to include propTypes when accepting props
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool
}

Student.defaultProps = {
    name: 'Guest',
    age: 0,
    isStudent: false,
}

export default Student