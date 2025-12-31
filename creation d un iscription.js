// Inputs
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const colorSelect = document.getElementById("color");

//  Buttons 
const btnApply = document.getElementById("btnApply");
const btnReset = document.getElementById("btnReset");

// Preview
const avatar = document.getElementById("avatar");
const pName = document.getElementById("pName");
const pAge = document.getElementById("pAge");
const pStatus = document.getElementById("pStatus");
const msg = document.getElementById("msg");
const profile = document.getElementById("profile");

// Live Preview
function updatePreview() {
    const name = nameInput.value.trim();
    const age = ageInput.value;
    const color = colorSelect.value;

    // Nom + Avatar
    if (name !== "") {
        pName.innerText = name;
        avatar.innerText = name.charAt(0).toUpperCase();
    } else {
        pName.innerText = "Nom";
        avatar.innerText = "Z";
    }

    // Age + Statut
    if (age !== "") {
        pAge.innerText = "Age : " + age;
        pStatus.innerText = age >= 18 ? "Statut : Adulte" : "Statut : Mineur";
    } else {
        pAge.innerText = "Age : —";
        pStatus.innerText = "Statut : —";
    }

    // Couleur
    avatar.style.background = color;
}

// Events Live
nameInput.addEventListener("input", updatePreview);
ageInput.addEventListener("input", updatePreview);
colorSelect.addEventListener("change", updatePreview);

//Appliquer
btnApply.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const age = ageInput.value;

    if (name === "" || age === "") {
        msg.className = "msg error";
        msg.innerText = "❌ Remplis tous les champs";
        profile.classList.remove("active");
        return;
    }

    msg.className = "msg success";
    msg.innerText = "✔ Profil appliqué avec succès";
    profile.classList.add("active");
});

// Reset 
btnReset.addEventListener("click", function () {
    nameInput.value = "";
    ageInput.value = "";
    colorSelect.selectedIndex = 0;

    avatar.innerText = "Z";
    avatar.style.background = "#3b82f6";

    pName.innerText = "Nom";
    pAge.innerText = "Age : —";
    pStatus.innerText = "Statut : —";

    msg.innerText = "";
    profile.classList.remove("active");
});
