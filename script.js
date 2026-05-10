//Get the form
const myForm = document.getElementById('registrationForm');
//listen for form submision
myForm.addEventListener('submit', function 
  (e) { 
    e.preventDefault();
  
 //Get input values
  const fullName = document.getElementById('fullName').value.trim();

  const email = document.getElementById('emailAddress').value;

  const password = document.getElementById('password').value;

  const confirmPassword = document.getElementById('confirmPassword').value;

  const age = document.getElementById('age').value;
  

  //Full name validation.must contin at least two words
  const nameWords = fullName.split("");
    if (fullName ===""||
  nameWords.length < 2) {
    alert("full name cannot be empty and must contain at least two words.");
    return;
  }
  
   //Email Validation using simple if statement check
if(!email.includes("@") || !
email.includes(".")) {
alert("Enter a valid email address (must include @ and .)");
       return;
  }

  //Password Validation, 1Uppercase,1 number, 1 special character
  
  if (password.length < 8) {
    alert("pasword must be at least 8 characters long.");
      return;
  }
  //Check for Uppercase,Number and Special Character using a loop
  let hasUppercase=false;
  let hasNumber =false;
  let hasSpecial =false;
  const specialChar = "!@#$%^&*()_+-=[]{}|;':\",./<>?";
  for (let char of password) {
    if (char >= 'A' && char <= 'Z') hasUppercase = true;
    if (char >= '0' && char <= '9') hasNumber = true;
    if (specialChar.includes(char)) hasSpecial = true;
  }
  if (!hasUppercase || !hasNumber || !hasSpecial) {
    alert("Password must contain at least one uppercase letter, one number, and one special character.");
    return;
  }
    
  //Confirm Password
  if (password !== confirmPassword) {
     alert('passwords do not match.');
     return;
  }
    
  //Age validation
  if (age < 18) {
    alert("you must be 18 or older to register");
    return;
  }
  //successful registraation message
  alert("Successful registration!");
   Form.reset();
});


alert('hello world')