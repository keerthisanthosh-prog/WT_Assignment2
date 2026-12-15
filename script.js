document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const result = document.getElementById("result");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let details = "<h2>Registration Successful!</h2><h3>Submitted Information</h3>";

        form.querySelectorAll("input, select, textarea").forEach(function (field) {
            const label = field.previousElementSibling.textContent;
            const paragraph = document.createElement("p");
            const bold = document.createElement("b");

            bold.textContent = label + ": ";
            paragraph.appendChild(bold);
            paragraph.appendChild(document.createTextNode(field.value));
            result.appendChild(paragraph);
        });

        result.innerHTML = details + result.innerHTML;
        form.style.display = "none";
    });
});