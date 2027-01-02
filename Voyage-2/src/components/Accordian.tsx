import { useState } from 'react';

const ITEMS = [
    {
        id: 1,
        title: "Accordion Item 1",
        body: "First Item Body",
    },
    {
        id: 2,
        title: "Accordion Item 2",
        body: "Second Item Body",
    },
    {
        id: 3,
        title: "Accordion Item 3",
        body: "Third Item Body",
    },
];

function Accordion() {
    const [activeItem, setActiveItem] = useState(1);

    const toggleItem = (id:number) => {
        setActiveItem((prev) => (prev === id ? 0 : id));
    };

    return(
        <>
            <div className = "accordion" id="accordionExample">
                {ITEMS.map((item) => {
                    const isOpen = openId === item.id;

                    return (
                        <div className = "accordion-item" key={item.id}>
                            <h2 className
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default Accordion;