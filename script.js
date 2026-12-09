
// View Profile Function
function viewProfile(name, role, description) {

    document.getElementById("profile-info").style.display = "block";

    document.getElementById("profile-name").innerHTML =
        "Name: " + name;

    document.getElementById("profile-role").innerHTML =
        "Role: " + role;

    document.getElementById("profile-description").innerHTML =
        "About: " + description;

    document.getElementById("profile-info").scrollIntoView({
        behavior: "smooth"
    });
}

// Close Profile
function closeProfile() {
    document.getElementById("profile-info").style.display = "none";
}

// Dark Mode Function
function toggleMode() {
    document.body.classList.toggle("dark");
}
