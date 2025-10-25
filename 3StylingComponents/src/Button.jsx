

function Button () {

    // inline styling 
    const styles = {
        // cant use any dashes and all values should be strings
        // each property should be separated by a comma
        backgroundColor: "hsl(200, 100%, 50%)",
        color: "white",
        padding: "10px 20px", // top/bottom right/left 
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
    }

    {/* Using the button element <button></button> 
        
        Remember to use curly braces in return statement for 
        variable styles
        
        Also remember to refer to .button in the className for muodule styling
        className={styles.button}*/}
    
    // for inline styling, remove className and use a style attribute
    // style={styles}, use curly bracesto set a dynamic value
        return (
    <button style={styles}>
        Click Me!
    </button>
    );
}
export default Button