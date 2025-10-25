import PropTypes from 'prop-types';
// part2, transform this list component so that its usable with 
// different lists, we are going to move the list of fruits to app.jsx
// and pass it to the list component as a prop
function List(props) {

    const itemList = props.items;

    const category = props.category;
    // create a list of fruits
    // const fruits = ['apple', 'banana', 'cherry', 'date'];

    // now convert our list of strings in to a list of objects
    // eacb object will have a name property and calories per serving
    // enclose each string with {} to make it an object
    // /const fruits = [{id: 1, name: 'apple', cals: 95},
    //               {id: 2,name: 'banana', cals: 45}, 
    //                {id: 3,name: 'cherry', cals: 105}, 
    //               {id: 4,name: 'date', cals: 20}
    //            ];

    // new list
    //                           For every fruit in fruits
    //                           => (meaning do this)
    //                           create a new list item element
    //                           that has the text of the fruit name
    // const listItems = fruits.map(fruit => <li>{fruit}</li>)

    // now we are going to create sort funtion to sort by name
    //fruits.sort((a, b) => a.name.localeCompare(b.name)); //alphabetical sort

    // sorting by calories
    //fruits.sort((a, b) => a.cals - b.cals); // numerical order

    // now we are going to filter by calories over 100
    
    // const lowCalFruits = fruits.filter(fruit => fruit.cals < 100);

    // const highCalFruits = fruits.filter(fruit => fruit.cals >= 100);

    // replace fruits with lowCalFruit/ highCalFruit
    //    const listItems = highCalFruits.map(highCalFruit => 
    //                                    <li key={highCalFruit.id}>
    //                                            {highCalFruit.name}: &nbsp; 
    //                                            </li>)

    // now we need use the fruits name property to display the name
    // since its an object now
    // we also need to add a key property to each list item
    // the key property should be a unique value
    // we can use the fruit name as the key since its unique
     const listItems = itemList.map(i => <li key={i.id}>
                                            {i.name}: &nbsp; 
                                            <b>{i.cals}</b> calories
                                            </li>)
    // we change the to key to fruit.id since we 
    // added id property to each object


    // return an unordered list 
    return (
            <>
            <h3 className="list-category">{category}</h3>
            <ul className="list-items">{listItems}</ul>
            </>);

}

List.PropTypes = {
    category: PropTypes.string,
    // items is an array of objects, so the prop type is arrayOf objects,
    // we use the shape method to define the shape of the object
    // and list each property and its type
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number,
                                                name: PropTypes.string,
                                                cals: PropTypes.number,
    }))
}

List.defaultProps = {
    category: "Category",
    items: [],
}

export default List