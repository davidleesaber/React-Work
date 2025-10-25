function Header() {
    return (
        <header>
            <h1>My website</h1>
            {/* Navigation element */}
            <nav>
                {/* Unordered list elemet */}
                <ul>
                    {/* List items with anchor tags, place Home, About, etc 
                    inside the achor tag so they become hyper links */}
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            {/* Horizontal rule */}
            <hr></hr>
        </header>
    );
}
export default Header