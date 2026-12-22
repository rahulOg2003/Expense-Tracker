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

    return(
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:col-span-full sm:text-4xl">
                Your expenses
            </h1>

            <p className="-mt-3 text-base font-medium text-teal-900/70 sm:col-span-full">
                Welcome,{currentUser.name}
            </p>

            <Link
                to='/addexpense'
                className="justify-self-start rounded-full bg-linear-to-r from-teal-700 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:col-span-full sm:text-base"
            >
                Add expense
            </Link>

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
            ) : (
                expenses.map((expense) => (
                    <div
                        key={expense.id}
                        className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 rounded-2xl border-l-4 border-teal-600 bg-white p-4 shadow-md ring-1 ring-teal-900/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-5"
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