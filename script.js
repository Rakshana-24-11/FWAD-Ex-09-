document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const deptYear = document.getElementById('deptYear').value;
    const eventSelect = document.getElementById('eventSelect').value;
    const confirmationBox = document.getElementById('confirmationBox');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (!fullName || !email || !phone || !deptYear || !eventSelect) {
        confirmationBox.className = 'confirmation error';
        confirmationBox.textContent = 'Please fill in all required fields before submitting.';
        return;
    }

    if (!emailRegex.test(email)) {
        confirmationBox.className = 'confirmation error';
        confirmationBox.textContent = 'Please enter a valid email address.';
        return;
    }

    if (!phoneRegex.test(phone)) {
        confirmationBox.className = 'confirmation error';
        confirmationBox.textContent = 'Contact number must be exactly 10 digits.';
        return;
    }

    confirmationBox.className = 'confirmation';
    confirmationBox.innerHTML = `
        <strong>Registration Confirmed!</strong><br>
        Thank you, <strong>${fullName}</strong> (${deptYear}).<br>
        You are registered for <strong>${eventSelect}</strong>. Confirmation details have been sent to <em>${email}</em>.
    `;

    this.reset();
});
