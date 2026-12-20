export function validateExpense(form) {
    const errors={}
    if(form.title.trim()===''){
        errors.title="Title is required"
    }
    if (!(Number(form.amount) > 0)) {
        errors.amount = "Enter an amount greater than 0"
    }

    if (!form.category) {
        errors.category = "Choose a category"
    }

    if (!form.date) {
        errors.date = "Choose a date"
    }

    return errors
    
}