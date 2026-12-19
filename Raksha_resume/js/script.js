
$(document).ready(function () {

    // Fade in the main page content
    $(".hero-content, .page").hide().fadeIn(1200);

    // Animate the project and content cards
    $(".content-card").hide().each(function (index) {
        $(this).delay(index * 300).fadeIn(800);
    });

    // Contact form submission
    $("#contactForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        if (name && email && message) {
            alert("Thank you " + name + "! Your message has been recorded on this page.");
            $(this)[0].reset();
        }
    });

});
