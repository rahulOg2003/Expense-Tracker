import FormField from '../components/FormField'
import {Link,useNavigate} from 'react-router-dom'
import {useState} from 'react'
import {validateExpense} from '../utils/validateExpense'
import {addExpense} from '../api/expenses'

function AddExpense() {
    const [form,setForm] = useState({
        title:'',
        amount:"",
        category:'',
        date:'',
        note:''

    })
    const [errors,setError] = useState({})
    const[loading,setLoading] = useState(false)
    const[serverError,setServerError] = useState('')
    const navigate = useNavigate()

    function handleChange(e) {
        setForm({...form,[e.target.name]:e.target.value})
        
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const results = validateExpense(form)
        setError(results)

         if (Object.keys(results).length === 0) {
                setLoading(true)
                setServerError("")
                try {
                    await addExpense(form)
                    
                    navigate("/")
                } catch (err) {
                    setServerError(err.message)
                } finally {
                    setLoading(false)
                }
            }
        
        
    }
    return(
        <div className="flex flex-1 flex-col items-center justify-center bg-teal-100 px-4 py-6">
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg sm:p-8"
            >
                <h1 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
                    Add Expense
                </h1>

                <FormField field ={"Title"} type={"text"} value={form.title} name={'title'} onInput={handleChange} error={errors.title}/>
                <FormField field ={"Amount"} type={"number"} value={form.amount} name={'amount'} onInput={handleChange} error={errors.amount}/>
                <FormField field ={"Date"} type={"date"} value={form.date} name={'date'} onInput={handleChange} error={errors.date}/>

                <div>
                    <label className="block text-sm font-medium text-slate-700">
                        Category
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="mt-2 block w-full cursor-pointer rounded-lg border border-slate-400 bg-white px-4 py-2.5 text-base text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
                            >
                                <option value="">Choose category</option>
                                <option value="Food">Food</option>
                                <option value="Travel">Travel</option>
                                <option value="Bills">Bills</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Other">Other</option>
                            </select>
                    </label>
                   {errors.category && <p className="mt-1.5 text-sm text-red-600">{errors.category}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700">
                        Note (optional)
                        <textarea
                            name="note"
                            value={form.note}
                            onChange={handleChange}
                            className="mt-2 block min-h-24 w-full resize-y rounded-lg border border-slate-400 px-4 py-2.5 text-base text-slate-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-200"
                        />
                    </label>
                </div>

                {serverError && <p role="alert" className="text-center text-sm text-red-600">{serverError}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? 'Saving...' : 'Add expense'}
                </button>

                <Link
                    to="/"
                    className="block text-center text-sm font-medium text-teal-700 hover:text-teal-800 hover:underline"
                >
                    Cancel
                </Link>
            </form>

        </div>
    )
    
}
export default AddExpense