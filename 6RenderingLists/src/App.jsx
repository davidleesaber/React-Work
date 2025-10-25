// rendering lists
import List from './List.jsx';

function App() {

  const fruits = [{id: 1, name: 'apple', cals: 95},
                  {id: 2,name: 'banana', cals: 45}, 
                  {id: 3,name: 'cherry', cals: 105}, 
                  {id: 4,name: 'date', cals: 20}
              ];

  const vegetables = [{id: 6, name: 'potatoes', cals: 110},
                  {id: 7,name: 'celery', cals: 15}, 
                  {id: 8,name: 'carrots', cals: 25}, 
                  {id: 9,name: 'corn', cals: 63}
              ];

  return (
    <>
      {/* checking for empty lists, we are going to use the && instead of 
          ?, that way we can get rid of the display null "else" branch */}
      {fruits.length > 0 && <List items={fruits} category="Fruits"/> }
      {vegetables.length > 0 && <List items={vegetables} category="Vegetables"/>}
    </>
  )
}

export default App
