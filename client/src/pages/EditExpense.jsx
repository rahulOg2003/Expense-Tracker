import {useParams,Link} from 'react-router-dom'
import{useState,useEffect} from 'react'
import {getExpenseById,updateExpense} from '../api/expenses'
import {useNavigate} from 'react-router-dom'
import FormField from '../components/FormField'
import {validateExpense} from '../utils/validateExpense'





function EditExpense() {
    const{id} = useParams()

    const [form,setForm] = useState({
            title:'',
            amount:"",
            category:'',
            date:'',
            note:''

        })
    const [errors,setErrors] = useState({})
    const[loading,setLoading] = useState(true)
    const[saving,setSaving] = useState(false)
    const[serverError,setServerError] = useState('')
    const navigate = useNavigate()

    useEffect(()=>{
        async function loadEdit() {
            try{
            const expense = await getExpenseById(id)
            setForm(expense)

            }catch(e){
                setServerError(e.message)
            }finally{
                setLoading(false)
            }


        }
        loadEdit()

    },[id])

    function handleChange(e) {
        setForm({...form,[e.target.name]:e.target.value})

    }


    async function handleSubmit(e) {

        e.preventDefault()

        const results = validateExpense(form)
        setErrors(results)


        if (Object.keys(results).length === 0) {
                setSaving(true)
                setServerError("")
            try{

                await updateExpense(id, form)
                navigate('/')
            }catch(e){
                setServerError(e.message)
            }finally {
                setSaving(false)
            }
        }




    }

    if(loading){
        return (
            <p className="animate-pulse py-16 text-center text-base font-semibold tracking-wide text-teal-800">
                Loading...
            </p>
        )
    }

    return(
        <div className="flex flex-1 flex-col items-center justify-center py-2 sm:py-6">
            <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-md space-y-5 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-teal-900/10 backdrop-blur sm:p-8"
            >
                <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text pb-1 text-center text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
                    Edit Expense
                </h1>

                <FormField field ={"Title"} type={"text"} value={form.title} name={'title'} onInput={handleChange} error={errors.title}/>
                <FormField field ={"Amount"} type={"number"} value={form.amount} name={'amount'} onInput={handleChange} error={errors.amount}/>
                <FormField field ={"Date"} type={"date"} value={form.date} name={'date'} onInput={handleChange} error={errors.date}/>

                <div>
                    <label className="block text-sm font-semibold tracking-wide text-teal-900/80">
                        Category
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="mt-2 block w-full cursor-pointer rounded-xl border border-teal-300 bg-teal-50/50 px-4 py-2.5 text-base font-normal tracking-normal text-slate-900 shadow-sm shadow-teal-900/5 outline-none transition hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-200/60"
                            >
                                <option value="">Choose category</option>
                                <option value="Food">Food</option>
                                <option value="Travel">Travel</option>
                                <option value="Bills">Bills</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Other">Other</option>
                            </select>
                    </label>
                   {errors.category && <p className="mt-1.5 pl-1 text-sm font-medium text-red-600">{errors.category}</p>}
                </div>

                <div>
                    <label className="block text-sm font-semibold tracking-wide text-teal-900/80">
                        Note (optional)
                        <textarea
                            name="note"
                            value={form.note}
                            onChange={handleChange}
                            className="mt-2 block min-h-24 w-full resize-y rounded-xl border border-teal-300 bg-teal-50/50 px-4 py-2.5 text-base font-normal tracking-normal text-slate-900 shadow-sm shadow-teal-900/5 outline-none transition hover:border-teal-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-200/60"
                        />
                    </label>
                </div>

                {serverError && <p role="alert" className="rounded-xl border-l-4 border-red-500 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700 shadow-sm">{serverError}</p>}

                <button
                    type="submit"
                    disabled={saving}
                    className="w-full cursor-pointer rounded-full bg-linear-to-r from-teal-700 to-emerald-600 py-3 font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {saving ? 'Saving...' : 'Save changes'}
                </button>

                <Link
                    to="/"
                    className="block rounded-full py-2 text-center text-sm font-semibold text-teal-700 transition hover:bg-teal-50 hover:text-teal-800"
                >
                    Cancel
                </Link>
            </form>
        </div>
    )




}
export default EditExpense
