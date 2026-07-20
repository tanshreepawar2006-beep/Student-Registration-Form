
 document.addEventListener("DOMContentLoaded", loadStudents);

document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let fullName = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let gender = document.getElementById("gender").value;
  let city = document.getElementById("city").value.trim();
  let errorMsg = document.getElementById("errorMsg");

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let mobilePattern = /^\d{10}$/;

  if (!fullName || !email || !mobile || !password || !confirmPassword || !gender || !city) {
    errorMsg.textContent = "All fields are required!";
    return;
  }
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Invalid email format!";
    return;
  }
  if (password.length < 8) {
    errorMsg.textContent = "Password must be at least 8 characters!";
    return;
  }
  if (!mobilePattern.test(mobile)) {
    errorMsg.textContent = "Mobile number must be exactly 10 digits!";
    return;
  }
  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match!";
    return;
  }

  errorMsg.textContent = "";
  alert("Registration Successful!");

  // Save student data in Local Storage
  let student = { fullName, email, mobile, gender, city };
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));

  // Refresh student list
  loadStudents();

  // Reset form
  document.getElementById("registrationForm").reset();
});

function loadStudents() {
  let studentList = document.getElementById("studentList");
  studentList.innerHTML = "";
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.forEach((student, index) => {
    let li = document.createElement("li");
    li.textContent = `${index + 1}. ${student.fullName} - ${student.email} - ${student.mobile} - ${student.gender} - ${student.city}`;
    studentList.appendChild(li);
  });
}
