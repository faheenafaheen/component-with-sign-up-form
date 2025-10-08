const formEl = document.forms.formField;
const fname = document.querySelector('#fname');
const mail = document.querySelector('#email');
const password = document.querySelector('#password');
const btnEl = document.querySelector("button");

formEl.addEventListener('submit', (event) => {

    //if it is not validate (ie) error in any one of it or all then prevent it from submitiing
    if (!validate()) {
        event.preventDefault();
    }
    else {
        console.log('btn is clicked');
    }
});

function validate() {
    const fnameVal = fname.value.trim();
    const mailVal = mail.value.trim();
    const passwordVal = password.value.trim();
    //check if any one input has error by using suceess true
    let success = true;
    //validate
    if (fnameVal === "") {
        success = false;
        setError(fname, "First Name is required");
    }
    else {
        setSuccess(fname);
    }

    //email
    if (mailVal === '') {
        success = false;
        setError(mail, "Email is required");
    } else if (!isValidEmail(mailVal)) {
        success = false;
        setError(mail, "please enter a valid email");
    }
    else {
        setSuccess(mail);
    }

    //password
    if (passwordVal === '') {
        success = false;
        setError(password, "Password is required");
    } else if (passwordVal.length < 8) {
        success = false;
        setError(password, 'password must be atleast 8 character');
    } else {
        setSuccess(password);
    }
    return success;
}

function setError(element, message) {
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = message;

    //add class 

    inputGroup.classList.add('error');
    inputGroup.classList.remove('success');
}

function setSuccess(element) {
    //eg fname's parentElement = inputGroup
    const inputGroup = element.parentElement;
    const errorElement = inputGroup.querySelector('.error');

    errorElement.innerText = '';

    //add class 
    inputGroup.classList.add('success');
    inputGroup.classList.remove('error');

}

function isValidEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
}
