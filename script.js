// 1. Greeting according to time
let hour = new Date().getHours();

let greeting;
if (hour < 12) {
    greeting = "Good Morning";
}
else if (hour < 17) {
    greeting = "Good Afternoon";
}
else {
    greeting = "Good Evening";
}

document.getElementById("greeting").innerText =
    greeting + ", I am Parvathi";


// 2. Dark Mode and Light Mode
let themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerText = "Light Mode";
    }
    else {
        themeBtn.innerText = "Dark Mode";
    }
});


// 3. Automatic Current Year
document.getElementById("year").innerText =
    new Date().getFullYear();


// 4. Smooth Navigation
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        console.log("Navigating to " + link.innerText);
    });

});
