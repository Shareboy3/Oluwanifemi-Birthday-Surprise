function submitName() {
  const name = document.getElementById("nameInput").value.trim();
  if (name) {
    window.location.href = `birthday.html?name=${encodeURIComponent(name)}`;
  } else {
    alert("Please enter your name to continue.");
  }
}
