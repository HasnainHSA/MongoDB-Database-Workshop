// ======================
// SIGNUP USER
// ======================

async function signupUser(){

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const semester = document.getElementById("semester").value;
  const project = document.getElementById("project").value;
  const password = document.getElementById("password").value;


  await fetch("http://localhost:5000/signup", {

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({

      name,
      email,
      contact,
      semester,
      project,
      password

    })

  });

  alert("Signup Successful");

  window.location.href = "login.html";

}


// ======================
// LOGIN USER
// ======================

async function loginUser(){

  const email = document.getElementById("loginEmail").value;

  const password = document.getElementById("loginPassword").value;

  const response = await fetch("http://localhost:5000/login", {

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({
      email,
      password
    })

  });

  const data = await response.json();

  if(data.success){

    localStorage.setItem("user", JSON.stringify(data.user));

    window.location.href = "dashboard.html";

  } else {

    alert(data.message);

  }

}


// ======================
// SHOW USER DATA
// ======================

let user = JSON.parse(localStorage.getItem("user"));

if(user){

  if(document.getElementById("userName")){

    document.getElementById("userName").innerHTML =
    `Welcome ${user.name}`;

    document.getElementById("userEmail").innerHTML =
    `Email: ${user.email}`;

    document.getElementById("userContact").innerHTML =
    `Contact: ${user.contact}`;

    document.getElementById("userSemester").innerHTML =
    `Semester: ${user.semester}`;

    document.getElementById("userProject").innerHTML =
    `Project: ${user.project}`;

  }

}


// ======================
// LOGOUT
// ======================

function logoutUser(){

  localStorage.removeItem("user");

  window.location.href = "login.html";

}


// ======================
// UPDATE ACCOUNT
// ======================

async function updateAccount(){

  const newName = prompt("Enter new name:", user.name);
  const newEmail = prompt("Enter new email:", user.email);
  const newContact = prompt("Enter new contact:", user.contact);
  const newSemester = prompt("Enter new semester:", user.semester);
  const newProject = prompt("Enter new project:", user.project);

  if(newName && newEmail && newContact && newSemester && newProject){

    const response = await fetch(`http://localhost:5000/update-user/${user._id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: newName,
        email: newEmail,
        contact: newContact,
        semester: newSemester,
        project: newProject
      })

    });

    const data = await response.json();

    if(data.success){

      localStorage.setItem("user", JSON.stringify(data.user));

      user = data.user;

      updateDashboardDisplay(data.user);

      alert("Profile Updated Successfully!");

    }

  }

}

// ======================
// UPDATE DASHBOARD DISPLAY
// ======================

function updateDashboardDisplay(userData) {
  if(document.getElementById("userName")){
    document.getElementById("userName").innerHTML = `Welcome ${userData.name}`;
    document.getElementById("userEmail").innerHTML = `Email: ${userData.email}`;
    document.getElementById("userContact").innerHTML = `Contact: ${userData.contact}`;
    document.getElementById("userSemester").innerHTML = `Semester: ${userData.semester}`;
    document.getElementById("userProject").innerHTML = `Project: ${userData.project}`;
  }
}


// ======================
// DELETE ACCOUNT
// ======================

async function deleteAccount(){

  await fetch(`http://localhost:5000/delete-account/${user._id}`, {

    method:"DELETE"

  });

  alert("Account Deleted");

  localStorage.removeItem("user");

  window.location.href = "index.html";

}