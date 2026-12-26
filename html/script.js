const links = document.querySelectorAll(".nav a");
links.forEach(link =>{
    link.addEventListener("click", function(event){
        console.log("Opening page:", this.href);
    });
});

function openPage(country){
if(country ==="UK"){
    window.location.href = "results.html";
}
if(country ==="USA"){
    window.location.href = "results.html";
}
if(country ==="Canada"){
    window.location.href = "results.html";
}
if(country ==="Ukraine"){
    window.location.href = "results.html";
}
};

const logo = document.getElementById("logo");
logo.addEventListener("click", function() {
    window.location.href = "index.html";
});