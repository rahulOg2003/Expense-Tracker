function FormField({field,value,onInput,type,error,name}) {
    return(
        <div>
            <label>
                {field}
                <input type={type} value={value} name={name} onChange={onInput}/>
                
            </label>
            {error && <p>{error}</p>}
                
        </div>
    )
    
    
}

export default FormField