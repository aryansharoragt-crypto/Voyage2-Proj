import Buttons from './components/Buttons';
import Alert from './components/Alert';
import {useState} from 'react';

function App() {
  const [alertVisible, setAlertVisible] = useState(false);
  return (    
    <>
    <div>
      { alertVisible && <Alert>Close</Alert>}
      <Buttons color = 'primary' onClick = {() => setAlertVisible(true)}>
        Yay Button
      </Buttons>
    </div>
    </>
  )
}

export default App;