document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const form = new FormData(this);
    const params = new URLSearchParams();

    form.forEach((value, key) => params.append(key, value));

    window.location.href = "sent.html?" + params.toString();
});