




const button = document.getElementById("clickbutton"); 
const uname = document.getElementById("input-username");
const username = document.getElementById("username");

button.addEventListener("click", () => {
    const value = uname.value.trim();
     console.log (value);

    localStorage.setItem("name", value);
    location.reload(); // reload the page to trigger load event
});

window.addEventListener("load", () => {
    const value = localStorage.getItem("name");
        username.innerText = "Welcome, Guest";

});
