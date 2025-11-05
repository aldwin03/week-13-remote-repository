// Wait until the page loads
document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");

    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        document.getElementById("result").textContent = "Kamusta, " + name + "!";    
        
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");

    button.addEventListener("click", function() {
        const age = document.getElementById("age").value;
        document.getElementById("result").textContent = "really, " + age + "?"; 
    })
})