export function validateCompanyRegistrationForm(form, passwordFlag = true) {
    const errors = {};

    // Common personal & disposable domains
    const BLOCKED_DOMAINS = new Set([
        'gmail.com', 'googlemail.com',
      //  'yahoo.com', 'ymail.com', 'rocketmail.com',
        'outlook.com', 'hotmail.com', 'live.com', 'msn.com',
        'icloud.com', 'me.com', 'mac.com',
        'proton.me', 'protonmail.com', 'zoho.com', 'aol.com',
        'mailinator.com', 'tempmail.com'
    ]);


    if (!form.company_name.trim()) {
        errors.company_name = 'Company name is required.';
    }

    if (!form.subdomain.trim()) {
        errors.subdomain = 'Workspace URL is required.';
    }


    if (!form.email.trim()) {
        errors.email = 'Work Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Please enter valid work email address.';
    } else {
        const domain = form.email.split('@')[1]?.toLowerCase().trim();
        if (BLOCKED_DOMAINS.has(domain)) {
            const domain = form.email.split('@')[1];
            errors.email = `Please use your work email. Personal addresses (@${domain}) are not accepted.`
        }
    }

    if (!form.name.trim()) {
        errors.name = 'Full Name is required.';
    }

    if (passwordFlag) {
        if (!form.password.trim()) {
            errors.password = "Password is required.";
        } else if (form.password.length < 8) {
            errors.password = "Password must be at least 8 characters.";
        } else {
            if (!form.password_confirmation.trim()) {
                errors.password = "Please confirm password.";
            } else if (form.password !== form.password_confirmation) {
                errors.password = "Passwords do not match.";
            }
        }



        if (!form.terms) {
            errors.terms = 'Please agree to terms and conditions';
        }


    }

    return errors;
}