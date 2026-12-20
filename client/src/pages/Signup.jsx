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
    return <div className="flex flex-1 flex-col items-center justify-center bg-teal-100 px-4 py-10">
        
        <h1 className="text-3xl font-bold text-slate-900">SignUp</h1>
        <p className="mt-2 text-slate-600">Sign up to continue</p>
        <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg sm:p-8"
        >
        <FormField field ={"Name"} type={"text"} value={form.name} name={'name'} onInput={handleChange} error={errors.name}/>
        <FormField field ={"Email"} type={"email"} value={form.email} name={'email'} onInput={handleChange} error={errors.email}/>
        <FormField field ={"Password"} type={"password"} value={form.password} name={'password'} onInput={handleChange} error={errors.password}/>
        <FormField field ={"Confirm Password"} type={"password"} value={form.confirmPassword} name={'confirmPassword'} onInput={handleChange} error={errors.confirmPassword}/>
        <button
            type='submit'
            disabled={loading}
            className="w-full cursor-pointer rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
            {loading ? "Creating account..." : "Signup"}
        </button>
        {serverError && <p role="alert" className="text-center text-sm text-red-600">{serverError}</p>}
        <Link
                    to='/login'
                    className="block text-center text-sm font-medium text-teal-700 hover:text-teal-800 hover:underline"
                >
                   Already have an account? Log in
                </Link>

        
        </form>
       



        </div>
    
}

export default Signup