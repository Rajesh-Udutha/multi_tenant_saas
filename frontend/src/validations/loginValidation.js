export function validateLoginForm(form) {
    const errors = {};


    if (!form.email.trim()) {
        errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Please enter valid email address.';
    } 


    if (!form.password.trim()) {
        errors.password = "Password is required.";
    }

    return errors;
}