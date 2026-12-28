// import ListGroup from './components/ListGroup';
import Header from './components/header';
import Bio from './components/bio';

function App()
{

  const page = 0;


  // let items = [
  //       'Shelby',
  //       'Cherry',
  //       'Sol',
  //       'Lark',
  //       'Josh',
  //       'Lark',
  //       'Lark',
  //   ]


  //   const handleSelectItem = (item: string) => {
  //     console.log(item);
  //   }

  return (
  <div>
    
    {/* <ListGroup items={items} heading={"string"} onSelectItem={handleSelectItem}/> */}
    
    
    <Header></Header>

    {page === 0 && <Bio></Bio>}
  
  
  </div>
  );
}





export default App;