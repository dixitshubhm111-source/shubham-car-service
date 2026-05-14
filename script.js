const form = document.querySelector("form");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.querySelector('input[type="text"]').value;

const phone = document.querySelector('input[type="tel"]').value;

const message = document.querySelector("textarea").value;
const whatsappMessage =
`🚗 New Booking Request %0A%0A
👤 Name: ${name}%0A
📞 Phone: ${phone}%0A
📝 Message: ${message}`;
window.open(
`https://wa.me/918755513113?text=${whatsappMessage}`,
"_blank"
);

});