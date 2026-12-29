// import ListGroup from './components/ListGroup';
import Header from './components/header';
import Page1 from './components/page1';
import Page2 from './components/page2';
import Page3 from './components/page3';
import Page4 from './components/page4';

import React, { useState } from 'react';

function App()
{

  


  const [page, setPage] = useState(0);

  const handleSendData = (data: number) => {
    setPage(data);
  }

  return (
  <div>
    
    {/* <ListGroup items={items} heading={"string"} onSelectItem={handleSelectItem}/> */}
    
    
    <Header onSendData={handleSendData}></Header>

    {page === 0 && <Page1></Page1>}
    {page === 1 && <Page2></Page2>}
    {page === 2 && <Page3></Page3>}
    {page === 3 && <Page4></Page4>}
  
  
  </div>
  );
}





export default App;