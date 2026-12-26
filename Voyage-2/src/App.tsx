import Exercise2 from './components/Exercise2';
import List2 from './components/List2';
import Buttons from './components/Buttons';
import Message from './components/Message';
import {useState} from 'react'

function App() {
  const items = [
    'Trains',
    'Busses',
    'Cars',
    'Planes'
  ]

  const [showMessage, setShowMessage] = useState(false);
  return (    
    <>
    <div>
      <List2 heading = 'MOVE' items={items} onSelectItem={() => null}/>
        <Exercise2></Exercise2>
        <Buttons onClick={() => setShowMessage(!showMessage)}  color = 'warning'>Wow</Buttons>
    </div>
    { showMessage && <Message></Message>}
    </>
  )
}

export default App;