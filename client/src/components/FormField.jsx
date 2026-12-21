function FormField({field,value,onInput,type,error,name}) {
    return(
        <div>
            <label className="block text-sm font-semibold tracking-wide text-teal-900/80">
                {field}
                <input
                    type={type}
                    value={value}
                    name={name}
                    onChange={onInput}
                    className="mt-2 block w-full rounded-xl border border-teal-300 bg-teal-50/50 px-4 py-2.5 text-base font-normal tracking-normal text-slate-900 shadow-sm shadow-teal-900/5 outline-none transition placeholder:text-slate-400 hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-200/60"
                />
                
            </label>
            {error && <p className="mt-1.5 pl-1 text-sm font-medium text-red-600">{error}</p>}
                
        </div>
    )
    
    
}

export default FormField