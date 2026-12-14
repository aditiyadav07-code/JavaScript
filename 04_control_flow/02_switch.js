// Basic syntax --
// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

const month = 3;

switch(month) {
    case 1:
        console.log("January");
        break;

    // shift + alt + down arrow => to copy down selected text

    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    
    default:
        console.log("Invalid month number");
        break;
}

// always use break after a case as everything after will be executed until break;

// can do the same w strings --
// switch works with strings; matches are case-sensitive
const month2 = "march"

switch (month2) {
    case "jan":
        console.log("January");
        break;
    case "feb":
        console.log("feb");
        break;
    case "march":
        console.log("march");
        break;
    case "april":
        console.log("april");
        break;

    default:
        console.log("default case match");
        break;
}