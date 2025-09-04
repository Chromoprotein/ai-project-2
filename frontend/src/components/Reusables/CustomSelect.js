import { useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

export default function CustomSelect( {name, value, options, onChange} ) {
    
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (name, option) => {
        // Fake a change event
        const fakeEvent = {
            target: {
                name: name,
                value: option,
            },
        };

        onChange(fakeEvent); // pass it into your normal handler

        setIsOpen(false);
    };

    return (
        <div className="formItem">
            <label className="smallLabel">{name}</label>
            <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="customSelectMenuButton"
            >
                {value || ""}
                <span className="customSelectMenuIcon"><MdOutlineKeyboardArrowDown /></span>
            </button>
            {isOpen && (
                <div className="customSelectMenu">
                    {options.map((option) => (
                        <div
                            key={option}
                            onClick={() => handleSelect(name, option)}
                            className="customSelectMenuOption"
                            >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}