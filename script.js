$(document).ready(function () {
    $("#registrationForm").submit(function (event) {
        event.preventDefault();

        let details = "";
        $("#registrationForm input, #registrationForm select, #registrationForm textarea").each(function () {
            let label = $(this).prev("label").text();
            details += "<p><b>" + label + ":</b> " + $("<div>").text($(this).val()).html() + "</p>";
        });

        $("#result").html("<h2>Registration Successful!</h2><h3>Submitted Information</h3>" + details);
        $("#registrationForm").hide();
    });
});