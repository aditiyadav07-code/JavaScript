const buttons = document.querySelectorAll('.button'); // Selection: selects all buttons as a NodeList
const body = document.querySelector('body');          // Selection: targets the <body>

buttons.forEach(function(button) {                    // Events: loops through buttons
    console.log(button);
    button.addEventListener('click', function(e) {    // Events: attaches a 'click' listener; 'e' is the event object
        console.log(e);
        console.log(e.target);                        // Target (e.target): identifies the exact clicked button

        // Styling: checks e.target.id and sets body.style.backgroundColor to match
        if(e.target.id === 'yellow') {
            body.style.backgroundColor = e.target.id;
        }
        if(e.target.id === 'red') {
            body.style.backgroundColor = e.target.id;
        }
        if(e.target.id === 'pink') {
            body.style.backgroundColor = e.target.id;
        }
        if(e.target.id === 'violet') {
            body.style.backgroundColor = e.target.id;
        }
        // Shortcut: all four if checks can be replaced by a single body.style.backgroundColor = e.target.id line
    });
});


// with switch --
// switch (e.target.id) {
//             case 'yellow':
//             case 'red':
//             case 'pink':
//             case 'violet':
//                 body.style.backgroundColor = e.target.id;
//                 break;
//             default:
//                 break;