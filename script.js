function handleSubmit(event) {
    event.preventDefault();

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const mailid = document.getElementById("mailid").value.trim();
    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;
    const contact = document.getElementById("contact").value;

    if (pass === "" || confirmPass === "" || contact === "") {
        alert("*All Fields are Required.");
    } else if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
    } else if (contact.length !== 10) {
        alert("Invalid Mobile Number")
    } else if (pass !== confirmPass) {
        alert("Passwords do not match!");
    } else if (isNaN(contact)) {
        alert("Mobile Number must be in digits.")
    } else {
        alert("Form Submitted Successful!");
        event.target.reset();
    }

}
