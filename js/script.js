// Button animation using jQuery
$(document).ready(function(){
    $("#learnMoreBtn").click(function(){
        $(".hero").slideUp(800).slideDown(800);
    });
});

// Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === "") {
        alert("Please fill all required fields.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}
