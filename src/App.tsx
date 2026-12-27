import ListGroup from './components/ListGroup';
import Testing from './components/Testing';

function App()
{
  let items = [
        'Portuguese',
        'English',
        'French',
        'Japanese',
    ]


    const handleSelectItem = (item: string) => {
      console.log(item);
    }

  return (
  <div>
    
    <ListGroup items={items} heading={"string"} onSelectItem={handleSelectItem}/>
    <Testing></Testing>
  
  
  </div>
  );
}





export default App;