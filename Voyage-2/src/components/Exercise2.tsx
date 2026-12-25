import ReactNode from 'react';
import React from 'react';
import { useState } from 'react';

function Exercise2() {
    const[alertVisible, setAlertVisibility] = useState(false);
    return (
        <>
            <div className = "alert theme-warning" role ="alert">
                <p>Please dismiss this message!</p>
                <button type = "button" className = "btn btn-primary" data-bs-dismiss = 'alert' aria-label = 'close'></button>
            </div>
            <button></button>
        </>
    );
}

export default Exercise2;