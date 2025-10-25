import nailong from './assets/nailong.jpg'

function Card() {
    {/* Since we want to apply some css styles, need to set a class,
        using className, this is because we are using jsx */}

    {/* In the img tag, need to put the image variable inside curly braces,
        also good practice to set an alt
        
        Set class name for the img that way we can apply css to it*/}
    return (
        <div className="card">
            <img className="card-image" src={nailong} alt="profile picture"></img>
            <h2 className="card-title">David</h2>
            <p className='card-text'>Im studing computer science and play video games</p>
        </div>
    );
}

export default Card