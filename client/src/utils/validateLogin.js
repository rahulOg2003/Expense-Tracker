export function validateLogin(form) {
    const errors={}
    const emailPattern = /^\S+@\S+\.\S+$/

    if(form.email.trim()===''){
        errors.email = "Email is required"
    }else if (!emailPattern.test(form.email)) {
        errors.email = 'Enter a valid email'
    }

    if(form.password.trim()===''){
        errors.password = 'Password is required'


    }
    return errors
    
}