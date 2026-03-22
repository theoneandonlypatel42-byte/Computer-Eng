let image = document.getElementById("sliderimage"); // the image that changes
let prevbtn = document.getElementById("previousBtn"); // previous button
let nextbtn = document.getElementById("nextBtn"); // next button

let images = ["unnamed (1).jpg", "unnamed (3).jpg", "unnamed (2).jpg"]; // array of images being shown
let current = 0; // start at first image

function showimage() { // function to show the current image
    image.src = images[current]; // change the image source to the current image
}

// only run slider if the elements exist on this page
if (image && prevbtn && nextbtn) {

    nextbtn.addEventListener("click", function () { // event listener for next button
        current = current + 1;
        if (current >= images.length) { // if past last image, go back to first
            current = 0;
        }
        showimage(); // show the current image
    });

    prevbtn.addEventListener("click", function () { // event listener for previous button
        current = current - 1;
        if (current < 0) { // if before first image, go to last
            current = images.length - 1;
        }
        showimage(); 
    });
}

// CONTACT FORM VALIDATION

let myForm = document.getElementById("myForm"); // the contact form


if (myForm) {
    myForm.addEventListener("submit", function (event) { 
        let name = document.getElementById("nameInput").value; // get name 
        let email = document.getElementById("emailInput").value; // get email 
        let message = document.getElementById("messageInput").value; // get message 

        if (name === "" || email === "" || message === "" || !email.includes("@")) {
            alert("Please fill in all fields and enter a valid email address.");
            event.preventDefault(); 
        } else {
            alert("Thanks! Message sent!");
        }
    });
}

function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("show");
}


//Why I Dont have it going to a database//

// I wanted to make a contaact form that would let me receive messages from the website, but due to the shortage of time and the fact that I have no experience with databases, I sadly could not implement this feature. I hope to learn how to do this in the future and add it to my website, but for now, I just have a simple form that validates the input and shows an alert message when the user submits the form    