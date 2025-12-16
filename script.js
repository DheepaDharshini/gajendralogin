document.addEventListener("DOMContentLoaded", function () {

   /* ================= HEADER LOAD ================= */
const headerWrapper = document.getElementById("header");

if (headerWrapper) {
    fetch("header.html")
        .then(res => res.text())
        .then(data => {
            // Insert header content
            headerWrapper.innerHTML = data;

            /* ================= STICKY SCROLL LOGIC ================= */
            const siteHeader = document.querySelector(".site-header");
            let lastScrollTop = 0;

            if (siteHeader) {
                window.addEventListener("scroll", function () {
                    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

                    if (scrollTop > lastScrollTop && scrollTop > 100) {
                        // Scrolling DOWN
                        siteHeader.classList.add("hide");
                        siteHeader.classList.remove("show");
                    } else {
                        // Scrolling UP
                        siteHeader.classList.add("show");
                        siteHeader.classList.remove("hide");
                    }

                    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
                });
            }
        })
        .catch(err => console.error("Header error:", err));
}

    

    /* ================= FOOTER ================= */
    const footer = document.getElementById("footer");
    if (footer) {
        fetch("footer.html")
            .then(res => res.text())
            .then(data => footer.innerHTML = data)
            .catch(err => console.error("Footer error:", err));
    }

    /* ================= PASSWORD TOGGLE ================= */
    const toggleIcons = document.querySelectorAll(".toggle-password");
    toggleIcons.forEach(icon => {
        icon.addEventListener("click", function () {
            const input = this.previousElementSibling;
            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                this.classList.replace("fa-eye", "fa-eye-slash");
            } else {
                input.type = "password";
                this.classList.replace("fa-eye-slash", "fa-eye");
            }
        });
    });

    /* ================= MY ACCOUNT TABS ================= */
    window.openTab = function (tabId, el) {
        document.querySelectorAll('.account-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        document.querySelectorAll('.account-menu li').forEach(item => {
            item.classList.remove('active');
        });

        const activeTab = document.getElementById(tabId);
        if (activeTab) activeTab.classList.add('active');
        if (el) el.classList.add('active');
    };

    /* ================= ADDRESS FORM ================= */
    const form = document.getElementById("addressForm");
    const card = document.getElementById("addressCard");

    window.toggleAddressForm = function () {
        if (!form) return;
        form.style.display = form.style.display === "block" ? "none" : "block";
    };

    window.editAddress = function () {
        if (!form) return;
        form.style.display = "block";

        document.getElementById("name").value =
            document.getElementById("showName")?.innerText || "";

        document.getElementById("phone").value =
            document.getElementById("showPhone")?.innerText || "";

        document.getElementById("addressLine").value =
            "2/9I, South Street, Thandupathu, Thoothukudi";

        document.getElementById("city").value = "Thoothukudi";
        document.getElementById("state").value = "Tamil Nadu";
        document.getElementById("pincode").value = "628208";
        document.getElementById("landmark").value =
            document.getElementById("showLandmark")?.innerText || "";
    };

    window.deleteAddress = function () {
        if (card && confirm("Are you sure you want to delete this address?")) {
            card.remove();
            if (form) form.style.display = "none";
        }
    };

    if (form) {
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
    }

});
