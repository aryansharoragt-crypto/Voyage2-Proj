import {useState} from 'react'

function Message() {
    const [name, setName] = useState('');

    return (
            <>
                <input type="text" placeholder="Enter name here" value={name} onChange={(e) => setName(e.target.value)}>
                </input>
                {name ? <h1>Hello {name}</h1> : <h1>Hello World</h1>}
            </>
        );
}

export default Message;