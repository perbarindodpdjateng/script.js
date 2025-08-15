const credentials = {
  username: btoa("peserta"),
  password: btoa("120825")
};

function checkLogin() {
  const inputUser = btoa(document.getElementById("username").value.trim());
  const inputPass = btoa(document.getElementById("password").value.trim());

  if (!inputUser || !inputPass) {
    alert("Username dan password wajib diisi!");
    return;
  }

  if (inputUser === credentials.username && inputPass === credentials.password) {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("viewer-container").style.display = "flex";
  } else {
    alert("Username atau password salah!");
  }
}
