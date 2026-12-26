import { MouseEvent, useState } from 'react';

interface Props {
    items:string[];
    heading:string;

    onSelectItem: (item:string) => void;
}

function List2({items, heading, onSelectItem}: Props) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [name, setName] = useState('')

    return (
        <>
            <h1>{heading}</h1>
            <ul className = 'list-group'>
                {items.map((item, index) =>
                    (<li className = { selectedIndex === index ? 'list-group-item active' : 'list-group-item'}
                    key={item}
                    onClick={() => 
                    {    setSelectedIndex(index);
                        onSelectItem(item);
                    }}
                    >{item}</li>
                ))} 
            </ul>
            {selectedIndex === 3 && <p>Lol you found the hidden one</p>}
        </>
    )
}

export default List2;
