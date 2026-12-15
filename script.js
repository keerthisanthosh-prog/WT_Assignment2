document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const result = document.getElementById("result");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        result.innerHTML = "<h2>Registration Successful!</h2><h3>Submitted Information</h3>";

        form.querySelectorAll("input, select, textarea").forEach(function (field) {
            const label = form.querySelector("label[for='" + field.id + "']");
            const fieldLabel = field.previousElementSibling.textContent;

            const p = document.createElement("p");
            const b = document.createElement("b");

            b.textContent = fieldLabel + ": ";
            p.appendChild(b);
            p.appendChild(document.createTextNode(field.value));
            result.appendChild(p);
        });

        form.style.display = "none";
    });
});
