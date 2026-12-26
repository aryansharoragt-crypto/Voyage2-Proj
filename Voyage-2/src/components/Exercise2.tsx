import { useState } from 'react';
import Buttons from './Buttons';
import Alert from './Alert';

function Exercise2() {
    const[alertVisible, setAlertVisibility] = useState(false);
    const [count, setCount] = useState(1);
    const [countText, setCountText] = useState('');

    const handleClick = () => {
        if (count <= 10) {
            setAlertVisibility(!alertVisible);
            setCount(count+1); 
            setCountText('Hello! Your Current Count Is: ' + count);
        } else if (count <= 20) {
            setAlertVisibility(!alertVisible);
            setCount(count+2);
            setCountText('Wow, thats a lot of clicks! Your Current Count Is: ' + count);
        } else if (count<=100) {
            setAlertVisibility(!alertVisible);
            setCount(count+5);
            setCountText('Maybe slow down? Your Current Count Is: ' + count);
        } else if (count >= 100) {
            setCount(count+5);
            setCountText('You crossed the threshhold, the alert is broken... Your Current Count Is: ' + count);
            setAlertVisibility(false);
        }
    };
    
    return (
        <>
            <div>
                {alertVisible === true && <Alert onClose = {() => setAlertVisibility(false)}>Bruh I dont wanna be here</Alert>}
                <Buttons color = 'success' onClick = {() => handleClick()}>
                    Open and Close
                </Buttons>
                <p>{countText}</p>
            </div>
        </>
    );
}

export default Exercise2;