let closeState = true;
const cards = document.getElementsByClassName("card");
// function hoverOn(el){
//     new Effect.Morph(el, {
//         style: 'background:#000; color:#fff;'
//     });
// }
// function hoverOff(el){
//     new Effect.Morph(el, {
//         style: 'background:#fff; color:#000;'
//     })
// }
// Array.from(cards).forEach(function(el){
//     el.addEventListener("mouseover", hoverOn(el));
//     el.addEventListener("mouseleave", hoverOff(el));
// })
const form = document.getElementById("subForm");
const formClose = document.getElementById("subClose");
form.addEventListener("click", (e) => {
    if(closeState){
        new Effect.Morph(form, {
            style: 'left: 0;',
            duration: 0.2
        });
        formClose.classList.toggle("toggle");
        closeState = false;
    }
    else if(e.target.matches(".test") || e.target.closest(".test")){
        new Effect.Morph(form, {
            style: 'left: -379px;',
            duration: 0.2
        });
        formClose.classList.toggle("toggle");
        closeState = true;
    }
});

new Autocompleter.Local('searchBar', 'autoComplete', ['Espresso', 'Drip Coffee', 'Latte', 'Iced Coffee', 'Hot Chocolate', 'Cappuccino'], {ignoreCase:true});

const footer = document.getElementsByTagName("footer")[0];
const footerButton = footer.querySelector("button");
const cookie = document.getElementById("internetCookie");
footerButton.addEventListener("click", (e) => {
    console.log("working");
    cookie.style.display = "block";
    new Effect.Opacity(cookie, {duration: 1, from: 0, to: 1});
});
