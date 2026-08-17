function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    addUserMessage(message);

    input.value = "";

    setTimeout(function () {
        let reply = getBotReply(message);
        addBotMessage(reply);
    }, 500);
}


// Add user message

function addUserMessage(message) {

    let chatBox = document.getElementById("chatBox");

    let userMessage = document.createElement("div");

    userMessage.className = "user-message";

    userMessage.innerText = message;

    chatBox.appendChild(userMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Add bot message

function addBotMessage(message) {

    let chatBox = document.getElementById("chatBox");

    let botMessage = document.createElement("div");

    botMessage.className = "bot-message";

    botMessage.innerHTML = message;

    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Generate chatbot reply

function getBotReply(message) {

    message = message.toLowerCase();


    // Greeting

    if (
        message.includes("hello") ||
        message.includes("hi") ||
        message.includes("hey")
    ) {

        return "Hello! 👋 How can I help you with your college enquiry?";
    }


    // Courses

    if (
        message.includes("course") ||
        message.includes("courses") ||
        message.includes("program")
    ) {

        return `
        <b>Courses Offered:</b><br><br>

        🎓 BCA - Bachelor of Computer Applications<br>
        🎓 BBA - Bachelor of Business Administration<br>
        🎓 B.Com - Bachelor of Commerce<br>
        🎓 BA - Bachelor of Arts
        `;
    }


    // Admission

    if (
        message.includes("admission") ||
        message.includes("apply") ||
        message.includes("application")
    ) {

        return `
        <b>Admission Information:</b><br><br>

        Admissions are based on eligibility requirements
        and the college admission process.<br><br>

        Please contact the college office for current
        admission dates and procedures.
        `;
    }


    // Fees

    if (
        message.includes("fee") ||
        message.includes("fees")
    ) {

        return `
        <b>Fee Information:</b><br><br>

        Course fees vary depending on the program.
        Please contact the college office for the
        latest fee structure.
        `;
    }


    // Timings

    if (
        message.includes("timing") ||
        message.includes("time") ||
        message.includes("working hours")
    ) {

        return `
        <b>College Timings:</b><br><br>

        Monday to Friday: 9:00 AM - 4:30 PM<br>
        Saturday: 9:00 AM - 1:00 PM
        `;
    }


    // Facilities

    if (
        message.includes("facility") ||
        message.includes("facilities")
    ) {

        return `
        <b>College Facilities:</b><br><br>

        📚 Library<br>
        💻 Computer Lab<br>
        🔬 Laboratories<br>
        🏫 Classrooms<br>
        ⚽ Sports Facilities<br>
        📶 Wi-Fi Facility
        `;
    }


    // Library

    if (
        message.includes("library") ||
        message.includes("book")
    ) {

        return `
        <b>Library:</b><br><br>

        The college library provides textbooks,
        reference books, newspapers and other
        educational resources for students.
        `;
    }


    // Hostel

    if (
        message.includes("hostel") ||
        message.includes("accommodation")
    ) {

        return `
        <b>Hostel:</b><br><br>

        Hostel facilities may be available for
        students. Please contact the college
        administration for availability and fees.
        `;
    }


    // Location

    if (
        message.includes("location") ||
        message.includes("where") ||
        message.includes("address")
    ) {

        return `
        <b>College Location:</b><br><br>

        Our college is located in the main city area.
        Please contact the college office for the
        complete address and directions.
        `;
    }


    // Contact

    if (
        message.includes("contact") ||
        message.includes("phone") ||
        message.includes("email")
    ) {

        return `
        <b>Contact Information:</b><br><br>

        📞 Phone: 9876543210<br>
        📧 Email: college@example.com<br><br>

        You can contact the college office during
        working hours.
        `;
    }


    // Principal

    if (
        message.includes("principal") ||
        message.includes("head")
    ) {

        return `
        <b>Principal:</b><br><br>

        The Principal is responsible for the overall
        academic and administrative activities of
        the college.
        `;
    }


    // Exam

    if (
        message.includes("exam") ||
        message.includes("examination")
    ) {

        return `
        <b>Examination:</b><br><br>

        Examination schedules and results are
        announced by the college/university.
        Students should check official notices
        for updates.
        `;
    }


    // Thank you

    if (
        message.includes("thank") ||
        message.includes("thanks")
    ) {

        return "You're welcome! 😊 Feel free to ask another question.";
    }


    // Goodbye

    if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {

        return "Goodbye! 👋 Have a great day!";
    }


    // Default response

    return `
    Sorry, I didn't understand your question. 😕<br><br>

    You can ask me about:<br>

    🎓 Courses<br>
    📝 Admission<br>
    💰 Fees<br>
    🕘 College Timings<br>
    📚 Library<br>
    🏠 Hostel<br>
    💻 Facilities<br>
    📍 Location<br>
    📞 Contact Details<br>
    📝 Exams
    `;
}


// Press Enter to send

function checkEnter(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

}