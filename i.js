function sendMessage() {
    let input = document.getElementById("inputMsg");
    let msg = input.value;

    if (msg === "") return;

    let chatBox = document.getElementById("chatBox");

    // user message
    chatBox.innerHTML += "<div class='you'>You: " + msg + "</div>";

    // bot reply (predefined logic)
    let reply = getBotReply(msg);

    chatBox.innerHTML += "<div class='bot'>Bot: " + reply + "</div>";

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

// simple chatbot logic (VERY IMPORTANT FOR EXAM)
function getBotReply(msg) {

    msg = msg.toLowerCase();

    if (msg == "hi") return "Hello!";
    else if (msg == "how are you") return "I'm good, thank you!";
    else if (msg == "what can you do") return "I can answer simple predefined questions.";
    else if (msg == "what is html") return "HTML is used to structure web pages.";
    else if (msg == "bye") return "Goodbye! Have a nice day!";
    else return "I'm sorry, I don't understand.";
}