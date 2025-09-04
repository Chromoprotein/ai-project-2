export function ProfileField({ label, type, name, value, onChange, inputType, edit, emptyField }) {
    return (
        <div key={name} className="formItem">
            <label className="smallLabel">{label}</label>
            {edit ?
                <>
                    {inputType === "textarea" ?
                        <textarea type={type} name={name} value={value} onChange={onChange}></textarea> : 
                        <input type={type} name={name} value={value} className="inputElement" onChange={onChange} />
                    }
                </> 
            : 
                <>{value && value.length > 0 ? <p>{value}</p> : <>{emptyField}</>}</>
            }
        </div>
    );
}