document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', function () {
        const input = this.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            this.classList.remove("fa-eye");
            this.classList.add("fa-eye-slash");
        } else {
            input.type = "password";
            this.classList.remove("fa-eye-slash");
            this.classList.add("fa-eye");
        }
    });
});

//My Account

function openTab(tabId) {
    document.querySelectorAll('.account-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('.account-menu li').forEach(item => {
        item.classList.remove('active');
    });

    document.getElementById(tabId).classList.add('active');
    event.target.classList.add('active');
}

/* address */
const form = document.getElementById("addressForm");
const card = document.getElementById("addressCard");

function toggleAddressForm() {
    form.style.display = form.style.display === "block" ? "none" : "block";
}

function editAddress() {
    form.style.display = "block";

    document.getElementById("name").value =
        document.getElementById("showName").innerText;

    document.getElementById("phone").value =
        document.getElementById("showPhone").innerText;

    document.getElementById("addressLine").value =
        "2/9I, South Street, Thandupathu, Thoothukudi";

    document.getElementById("city").value = "Thoothukudi";
    document.getElementById("state").value = "Tamil Nadu";
    document.getElementById("pincode").value = "628208";
    document.getElementById("landmark").value =
        document.getElementById("showLandmark").innerText;
}

function deleteAddress() {
    if (confirm("Are you sure you want to delete this address?")) {
        card.remove();
        form.style.display = "none";
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("showName").innerText =
        document.getElementById("name").value;

    document.getElementById("showPhone").innerText =
        document.getElementById("phone").value;

    document.getElementById("showLandmark").innerText =
        document.getElementById("landmark").value || "0";

    alert("Address saved successfully!");
    form.style.display = "none";
});


// Header Footer

document.addEventListener("DOMContentLoaded", function () {

    fetch("header.html")
        .then(response => {
            if (!response.ok) throw new Error("Header not found");
            return response.text();
        })
        .then(data => {
            document.getElementById("header").innerHTML = data;
        })
        .catch(error => console.error(error));

    fetch("footer.html")
        .then(response => {
            if (!response.ok) throw new Error("Footer not found");
            return response.text();
        })
        .then(data => {
            document.getElementById("footer").innerHTML = data;
        })
        .catch(error => console.error(error));

});

