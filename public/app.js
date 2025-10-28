window.addEventListener('load', function () {

    console.log('app is working');

    /* ------------------------------- socket code ------------------------------ */

    //establish client-side socket connection
    let socket = io();
    socket.on('connect', () => {
        console.log('Connected');
    });


    //Generate random color for this client
    function random(min, max) {
        return Math.random() * (max - min) + min | 0;
    }

    let r = random(55, 240);
    let g = random(55, 240);
    let b = random(55, 240);
    let myColor = `rgb(${r}, ${g}, ${b})`;

    // Set CSS variable so it can be used in stylesheet
    // thank you Claude for generating this code
    document.documentElement.style.setProperty('--my-color', myColor);


    /* ---------------- RECEIVE a socket message from the server ---------------- */

    //receive a socket message from the server
    let word = document.getElementById('container');


    //listen for data and log data
    socket.on('word-back', (data) => {
        console.log("Message arrived!");
        console.log(data);

        //Create a message string and page element
        let wordBack = data.word;
        let wordElement = document.createElement('p');
        wordElement.innerHTML = wordBack;

        //Position element randomly on the page
        wordElement.style.position = 'absolute';
        wordElement.style.left = Math.random() * (80 - 10) + 10 + 'vw';
        wordElement.style.top = Math.random() * (80 - 10) + 10 + 'vh';
        wordElement.style.color = data.color; // Apply the client's color
        wordElement.style.animation = 'fadeOut 60s forwards'; //fading animation


        //Add the element with the message to the page
        word.appendChild(wordElement);
    });

    /* ------------------ SEND a socket message to the Server ------------------ */
    let wordInput = document.getElementById('wordInput');
    let sendButton = document.getElementById('sendButton');

    sendButton.addEventListener('click', function () {
        let NewWord = wordInput.value;

        let wordData = {
            word: NewWord,
            color: myColor // Include the client's color
        };

        //Send the message object to the server
        socket.emit('word', wordData);

        // Clear the input field after sending
        wordInput.value = '';
    });

    // Allow pressing Enter to send
    wordInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendButton.click();
        }
    });
});
