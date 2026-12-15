export function validateResetFormValidation(form){
	const errors = {};
	
	
	if(!form.password.trim()){
		errors.password = "Password is required.";
	}else if(form.password.length < 8){
		errors.password = "Password must be at least 8 characters.";
	}
	
	if(!form.password_confirmation.trim()){
		errors.password_confirmation = "Please confirm password.";
	}else if(form.password !== form.password_confirmation){
		errors.password_confirmation = "Passwords do not match.";
	}
	
	return errors;
}