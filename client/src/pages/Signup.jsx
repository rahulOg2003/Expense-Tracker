import FormField from '../components/FormField'
import {useState} from 'react'
import {validateSignup} from '../utils/validateSignup'
import {Link,useNavigate} from 'react-router-dom'
import {signup} from '../api/auth'


function Signup() {
    
    const[form,setForm]=useState({
        name: "",
        email:"",
        password:"",
        confirmPassword:""
    })
    const[errors,setError] = useState({})
    const[loading,setLoading] = useState(false)
    const[serverError,setServerError] = useState("")
    const navigate = useNavigate()

    function handleChange(e) {
        
        setForm({...form,[e.target.name]:e.target.value})

        
    }
    async function handleSubmit(e) {
        e.preventDefault()
        const results = validateSignup(form)
        setError(results)

        if (Object.keys(results).length === 0) {
        setLoading(true)
        setServerError("")
        try {
            await signup(form)
            
            navigate("/login")
        } catch (err) {
            setServerError(err.message)
        } finally {
            setLoading(false)
        }
    }

        
        


        
    }
    return <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        
        <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text pb-1 text-center text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">SignUp</h1>
        <p className="mt-1 text-center text-base font-medium text-teal-900/70">Sign up to continue</p>
        <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 w-full max-w-md space-y-5 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-teal-900/10 backdrop-blur sm:mt-8 sm:p-8"
        >
        <FormField field ={"Name"} type={"text"} value={form.name} name={'name'} onInput={handleChange} error={errors.name}/>
        <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
        <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>
        <FormField field ={"Confirm Password"} type={"password"} value={form.confirmPassword} name={'confirmPassword'} onInput={handleChange} error={errors.confirmPassword}/>
        <button
            type='submit'
            disabled={loading}
            className="w-full cursor-pointer rounded-full bg-linear-to-r from-teal-700 to-emerald-600 py-3 font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
            {loading ? "Creating account..." : "Signup"}
        </button>
        {serverError && <p role="alert" className="rounded-xl border-l-4 border-red-500 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700 shadow-sm">{serverError}</p>}
        <Link
                    to='/login'
                    className="block rounded-full py-2 text-center text-sm font-semibold text-teal-700 transition hover:bg-teal-50 hover:text-teal-800"
                >
                   Already have an account? Log in
                </Link>

        
        </form>
       



        </div>
    
}

export default Signup