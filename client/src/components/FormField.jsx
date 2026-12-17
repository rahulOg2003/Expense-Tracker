function FormField({field,value,onInput,type,error,name}) {
    return(
        <div>
            <label className="block text-sm font-medium text-slate-700">
                {field}
                <input
                    type={type}
                    value={value}
                    name={name}
                    onChange={onInput}
                    className="mt-2 block w-full rounded-lg border border-slate-400 px-4 py-2.5 text-base text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
                />
                
            </label>
            {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
                
        </div>
    )
    
    
}

export default FormField