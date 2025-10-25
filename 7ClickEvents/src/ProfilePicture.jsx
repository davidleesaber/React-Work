 

function ProfilePicture() {
    const imgUrl = './src/assets/nailong.jpg';

    // how to make the console say ouch when image is clicked
     const handleClick1 = () => {
        console.log("ouch");
    }

    // how to make the picture disappear when clicked using e
    const handleClick = (e) => {
        e.target.style.display ="none";
    }
    return (
        // <img onClick={handleClick1} src = {imgUrl}></img>
        <img onClick={(e) => handleClick(e)} src = {imgUrl}></img>
    
    );
}

export default ProfilePicture 