
let userInput = document.getElementById('date');
let result = document.getElementById('result');

// Set maximum date to today's local date
let today = new Date();

userInput.max = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;


// Calculate Age Function
function calculateAge() {

    // Check if date is selected
    if (userInput.value === "") {
        alert("Please select your date of birth");
        return;
    }

    // Get birth date
    let birthDate = new Date(userInput.value + "T00:00:00");

    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();

    // Get today's date
    let today = new Date();

    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    // Variables for age
    let d3, m3, y3;

    // Calculate years
    y3 = y2 - y1;

    // Calculate months
    if (m2 >= m1) {
        m3 = m2 - m1;
    } 
    else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    // Calculate days
    if (d2 >= d1) {
        d3 = d2 - d1;
    } 
    else {
        m3--;

        d3 = getDaysInMonth(m2 - 1, y2) + d2 - d1;
    }

    // Adjust months and years
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }

    // Display result
    result.innerHTML = `You are <span>${y3}</span> years, <span>${m3}</span> months, and <span>${d3}</span> days old.`;

}


// Get number of days in a month
function getDaysInMonth(month, year) {

    return new Date(year, month, 0).getDate();

}
