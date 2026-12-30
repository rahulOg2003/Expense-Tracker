import FormField from '../components/FormField'
import {Link,useNavigate} from 'react-router-dom'
import {useState} from 'react'
import {validateLogin} from '../utils/validateLogin'
import {login} from '../api/auth'
import {useAuth} from '../context/AuthContext'




function Login() {
    const [form,setForm] = useState({
        email:"",
        password:""
    })
    const { login: saveUser } = useAuth()
    const[errors,setError] = useState({})
    const[loading,setLoading] = useState(false)
    const[serverError,setServerError] = useState("")
    const navigate = useNavigate()

    function handleChange(e) {
       setForm({...form,[e.target.name]:e.target.value})
        
    }

   async function handleSubmit(e) {
        e.preventDefault()
        const results = validateLogin(form)
        setError(results)
          if (Object.keys(results).length === 0) {
                setLoading(true)
                setServerError("")
                try {
                    const user = await login(form)
                    saveUser(user)
                    navigate("/")
                } catch (err) {
                    setServerError(err.message)
                } finally {
                    setLoading(false)
                }
            }
        
    }

    return(
        <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-1 items-center justify-center px-4 py-10"
        >
            <div className="w-full max-w-md space-y-5 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-teal-900/10 backdrop-blur sm:p-8">

                <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text pb-1 text-center text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">Log in</h1>

                <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
                <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>

                <button
                    type='submit'
                    disabled={loading}
                    className="w-full cursor-pointer rounded-full bg-linear-to-r from-teal-700 to-emerald-600 py-3 font-semibold text-white shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {loading ? "Logging in.." : "Log in"}
                </button>
                {serverError && <p role="alert" className="rounded-xl border-l-4 border-red-500 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700 shadow-sm">{serverError}</p>}

                <Link
                    to='/signup'
                    className="block rounded-full py-2 text-center text-sm font-semibold text-teal-700 transition hover:bg-teal-50 hover:text-teal-800"
                    
                >
                    New here? Create an account
                </Link>

            </div>
        </form>
        
    )
    
}

export default Login