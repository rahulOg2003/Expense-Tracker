import {useState,useEffect} from 'react'
import {getExpenses} from '../api/expenses'
import {deleteExpense} from '../api/expenses'
import{Link} from 'react-router-dom'
function Home() {
    const currentdata = localStorage.getItem("currentUser")
    const currentUser = JSON.parse(currentdata)

    const[expenses,setExpenses] = useState([])
    const[loading,setLoading] = useState(true)
    const[error,setError] = useState('')
    const[month,setMonth]=useState('')
    const[category,setCategory] = useState('')
    const[text,setText] = useState('')

    async function handleDelete(id) {

        const ok = window.confirm("Delete this expense?")
        if (!ok) {
            return
        }
        try{
            await deleteExpense(id)
           setExpenses(expenses.filter((item) => item.id !== id))
        }catch(e){
            setError(e.message)
        }
        
    }

    useEffect(()=>{
        async function loadExpenses() {
            try{
                const data = await getExpenses()
                setExpenses(data)
                
            }catch(e){
                setError(e.message)
            }finally{
                setLoading(false)
            }
             
        }

        loadExpenses()
       


    },[])

    if(loading){
        return (
            <p className="animate-pulse py-16 text-center text-base font-semibold tracking-wide text-teal-800">
                Loading expenses...
            </p>
        )
    }

    
    
    
    

    
    

    
    const visibleExpenses = expenses.filter((item)=>(month==='' || item.date.startsWith(month)) && (category==='' || item.category===category) && item.title.toLowerCase().includes(text.trim().toLowerCase()))

    


    

    const total = visibleExpenses.reduce((sum,item)=>sum + item.amount,0)
    

    return(
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text row-start-1 text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl lg:col-span-2">
                Your expenses
            </h1>

            <p className="row-start-2 -mt-3 text-base font-medium text-teal-900/70 lg:col-span-2">
                Welcome,{currentUser.name}
            </p>

            <Link
                to='/addexpense'
                className="row-start-3 rounded-full bg-linear-to-r from-teal-700 to-emerald-600 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-center sm:justify-self-end sm:text-base lg:col-start-3"
            >
                Add expense
            </Link>

            <input
                className="row-start-4 block w-full max-w-md min-w-0 justify-self-center rounded-full border border-white/60 bg-white/80 bg-[url('/search.svg')] bg-size-[1.125rem] bg-position-[left_1rem_center] bg-no-repeat py-2.5 pr-4 pl-11 text-base font-medium text-teal-900 shadow-lg shadow-teal-900/10 ring-1 ring-teal-900/5 outline-none backdrop-blur-sm transition placeholder:font-normal placeholder:text-teal-900/60 hover:bg-white hover:shadow-teal-900/20 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-300/60 sm:col-span-full sm:row-start-3"
                type='text'
                value={text}
                onChange={(e)=>setText(e.target.value)}
                placeholder='Search your expenses'
            />

            <div className="row-start-6 empty:hidden sm:col-span-full sm:row-start-5">
                {visibleExpenses.length > 0 && (
                    <p className="text-lg font-bold tracking-wide text-teal-900 tabular-nums sm:text-xl">
                        Total:₹{total}
                    </p>
                )}
            </div>
            
            <div className="row-start-5 grid grid-cols-1 items-end gap-4 rounded-3xl border border-white/60 bg-white/80 p-4 shadow-xl shadow-teal-900/10 backdrop-blur-sm sm:col-span-full sm:row-start-4 sm:grid-cols-[1fr_1fr_auto] sm:p-5">
                <label className="block text-sm font-semibold tracking-wide text-teal-900">
                    Month
                    <input
                        className="mt-2 block w-full cursor-pointer rounded-xl border border-teal-300 bg-teal-50/50 px-4 py-2.5 text-base font-normal tracking-normal text-slate-900 shadow-sm shadow-teal-900/5 outline-none transition hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-200/60"
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    />
                </label>

                <label className="block text-sm font-semibold tracking-wide text-teal-900">
                    Category
                    <select
                        className="mt-2 block w-full cursor-pointer rounded-xl border border-teal-300 bg-teal-50/50 px-4 py-2.5 text-base font-normal tracking-normal text-slate-900 shadow-sm shadow-teal-900/5 outline-none transition hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-200/60"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All categories</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Bills">Bills</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                    </select>
                </label>

                <button
                    className="rounded-full border border-teal-200 bg-teal-50 px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 active:scale-95 sm:text-base"
                    type="button"
                    onClick={() => {
                        setMonth("")
                        setCategory("")
                        setText('')
                    }}
                >
                    Clear filters
                </button>
            </div>

            {error && (
                <p
                    role="alert"
                    className="rounded-xl border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 shadow-sm sm:col-span-full"
                >
                    {error}
                </p>
            )}

            {expenses.length === 0 && !error ? (
                <p className="rounded-2xl border-2 border-dashed border-teal-300 bg-white/70 px-4 py-12 text-center text-base font-medium text-teal-900/70 sm:col-span-full">
                    No expenses yet. Add your first one
                </p>
            ) : (visibleExpenses.length === 0   ? <p className="rounded-2xl border-2 border-dashed border-teal-300 bg-white/70 px-4 py-12 text-center text-base font-medium text-teal-900/70 sm:col-span-full">No expenses match these filters</p> : 
                
                visibleExpenses.map((expense) => (
                    <div
                        key={expense.id}
                        className="grid grid-cols-[1fr_auto] content-start items-center gap-x-3 gap-y-3 rounded-2xl border-l-4 border-teal-600 bg-white p-4 shadow-md ring-1 ring-teal-900/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-5"
                    >
                        <p className="min-w-0 truncate text-base font-bold text-slate-900 sm:text-lg">
                            {expense.title}
                        </p>

                        <p className="text-right text-lg font-extrabold text-teal-700 tabular-nums sm:text-xl">
                            ₹{expense.amount}
                        </p>

                        <p className="justify-self-start rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 uppercase">
                            {expense.category}
                        </p>

                        <p className="text-right text-xs font-medium text-slate-500 sm:text-sm">
                            {expense.date}
                        </p>

                        {expense.note && (
                            <p className="col-span-2 rounded-lg bg-slate-50 px-3 py-2 text-sm break-words text-slate-600 italic">
                                {expense.note}
                            </p>
                        )}

                        <Link
                            to={`/edit/${expense.id}`}
                            aria-label={`Edit ${expense.title}`}
                            className="justify-self-end rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 active:scale-95"
                        >
                            Edit
                        </Link>

                        <button
                            type="button"
                            aria-label={`Delete ${expense.title}`}
                            onClick={()=>{handleDelete(expense.id)}}
                            className="justify-self-end rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-600 transition hover:border-red-500 hover:bg-red-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 active:scale-95"
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    )
    
}

export default Home