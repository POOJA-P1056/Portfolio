
const text = [
"AIML Engineering Student",
"Python Developer",
"Web Developer",
"Machine Learning Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type,1000);
    }
    else{
        setTimeout(type,100);
    }

})();

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

const hiddenElements =
document.querySelectorAll("section");

hiddenElements.forEach(el =>
observer.observe(el));
