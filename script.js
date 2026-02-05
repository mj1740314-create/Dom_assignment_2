// Task 1: Select Element by ID
let heading = document.getElementById("studentHeading");
console.log(heading);
heading.innerText = "DOM Element Selected by ID";

// Task 2: Select Elements by Tag Name
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
paragraphs[0].innerText = "First paragraph updated";

// Task 3: Select Elements by Class Name
let buttons = document.getElementsByClassName("btn");
console.log(buttons);
buttons[1].innerText = "Click Me";

// Task 4: Use querySelector
let qsHeading = document.querySelector(".qsHeading");
console.log(qsHeading);
qsHeading.style.color = "blue";

// Task 5: Use querySelectorAll
let listItems = document.querySelectorAll("li");
console.log(listItems);
listItems.forEach(function(item) {
    item.style.color = "green";
});

// Task 6: Change Style Using Selected Element
let styleParagraph = document.querySelector(".stylePara");
console.log(styleParagraph);
styleParagraph.style.fontSize = "20px";
styleParagraph.style.color = "white";
styleParagraph.style.backgroundColor = "purple";
