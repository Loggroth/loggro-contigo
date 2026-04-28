function scrollRutas(){
document.getElementById("rutas")
.scrollIntoView({
behavior:"smooth"
});
}

function openModal(area){
document.getElementById(
"bookingModal"
).style.display="flex";

document.getElementById(
"modalTitle"
).innerText=
"Agenda con "+area;
}

function closeModal(){
document.getElementById(
"bookingModal"
).style.display="none";
}

function confirmBooking(){

alert(
"¡Espacio agendado exitosamente!\n\nRecibirás invitación por Teams."
);

window.open(
"https://teams.microsoft.com",
"_blank"
);

closeModal();
}

window.onclick=function(e){
const modal=
document.getElementById(
"bookingModal"
);

if(e.target===modal){
closeModal();
}
}

document.querySelectorAll(
".accordion-btn"
).forEach(btn=>{

btn.addEventListener(
"click",
function(){

this.parentElement
.classList.toggle(
"active"
);

});

});

window.onload=function(){
window.scrollTo(0,0);
}