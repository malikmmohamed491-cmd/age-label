function calculateAgeLabel() {
    const dateInput = document.getElementById('birthDate');
    const errorEmpty = document.getElementById('error-empty');
    const errorFuture = document.getElementById('error-future');
    
    const yearDisplay = document.getElementById('years');
    const monthDisplay = document.getElementById('months');
    const dayDisplay = document.getElementById('days');

    // Reset visibility
    errorEmpty.style.display = 'none';
    errorFuture.style.display = 'none';

    if (!dateInput.value) {
        errorEmpty.style.display = 'block';
        return;
    }

    const birthDate = new Date(dateInput.value);
    const today = new Date();

    if (birthDate > today) {
        errorFuture.style.display = 'block';
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Borrowing days from previous month
    if (days < 0) {
        months--;
        const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += daysInLastMonth;
    }

    // Borrowing months from previous year
    if (months < 0) {
        years--;
        months += 12;
    }

    // Update Label Values
    yearDisplay.innerText = years;
    monthDisplay.innerText = months;
    dayDisplay.innerText = days;
}