function Footer() {
    return (
        <footer>
            {/* paragraph element */}
            {/* we can insert java scrip[t inside the return
            statement, we can this using curly braces 
            example is shown below: {new Date().getFullYear()}*/}
            <p>&copy; {new Date().getFullYear()} David's Website</p>
        </footer>
    );
}

export default Footer