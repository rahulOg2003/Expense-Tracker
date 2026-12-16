import FormField from '../components/FormField'

function Signup() {
    return <div>
        
        <h1>SignUp</h1>
        <p>Sign up to continue</p>
        <form>
        <FormField field ={"Name"} type={"text"} value={text} name={'name'} onInput={onInput} error={""}/>
        <FormField field ={"Email"} type={"email"} value={text} name={'email'} onInput={onInput} error={""}/>
        <FormField field ={"Password"} type={"password"} value={text} name={'password'} onInput={onInput} error={""}/>
        <FormField field ={"Confirm Password"} type={"password"} value={text} name={'confirmPassword'} onInput={onInput} error={""}/>
        <button type='submit'>Signup</button>
        </form>
       



        </div>
    
}

export default Signup