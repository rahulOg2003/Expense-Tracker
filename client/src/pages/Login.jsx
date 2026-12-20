import FormField from '../components/FormField'
import {Link,useNavigate} from 'react-router-dom'
import {useState} from 'react'
import {validateLogin} from '../utils/validateLogin'
import {login} from '../api/auth'




function Login() {
    const [form,setForm] = useState({
        email:"",
        password:""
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
        const results = validateLogin(form)
        setError(results)
          if (Object.keys(results).length === 0) {
                setLoading(true)
                setServerError("")
                try {
                    const user = await login(form)
                    localStorage.setItem("currentUser", JSON.stringify(user))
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
            className="flex flex-1 items-center justify-center bg-teal-100 px-4 py-10"
        >
            <div className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg sm:p-8">

                <h1 className="text-center text-3xl font-bold text-slate-900">Log in</h1>

                <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
                <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>

                <button
                    type='submit'
                    disabled={loading}
                    className="w-full cursor-pointer rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                    {loading ? "Logging in.." : "Log in"}
                </button>
                {serverError && <p role="alert" className="text-center text-sm text-red-600">{serverError}</p>}

                <Link
                    to='/signup'
                    className="block text-center text-sm font-medium text-teal-700 hover:text-teal-800 hover:underline"
                    
                >
                    New here? Create an account
                </Link>

            </div>
        </form>
        
    )
    
}

export default Login