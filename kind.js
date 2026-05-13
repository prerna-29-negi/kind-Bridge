let selectedNGO = "";

document.addEventListener("DOMContentLoaded",function(){

const districts=[
"Almora","Bageshwar","Chamoli","Champawat","Dehradun",
"Haridwar","Nainital","Pauri Garhwal","Pithoragarh",
"Rudraprayag","Tehri Garhwal","Udham Singh Nagar","Uttarkashi"
];

const districtSelect=document.getElementById("districtSelect");

districts.forEach(d=>{
let option=document.createElement("option");
option.value=d;
option.textContent=d;
districtSelect.appendChild(option);
});

let selectedCategory="";
let allNGOs=[];

window.scrollToNGO=function(){
document.getElementById("ngoSection").scrollIntoView({behavior:"smooth"});
}

window.selectCategory=function(category){
selectedCategory=category;
displayNGOs();
}

function displayNGOs(){

const container=document.getElementById("ngoContainer");
container.innerHTML="";

if(!districtSelect.value){
alert("Select district first");
return;
}

for(let i=1;i<=3;i++){

const ngo={
name:selectedCategory+" NGO "+i,
district:districtSelect.value
};

const card=document.createElement("div");
card.className="ngo-card";

card.innerHTML=`
<h3>${ngo.name}</h3>
<p>District: ${ngo.district}</p>
<button onclick="donate('${ngo.name}')">Donate</button>
`;

container.appendChild(card);

}

}

window.filterNGOs=function(){

const search=document.getElementById("ngoSearch").value.toLowerCase();
const cards=document.querySelectorAll(".ngo-card");

cards.forEach(card=>{
card.style.display=card.textContent.toLowerCase().includes(search)?"block":"none";
});

}

window.donate=function(name){
selectedNGO=name;
document.getElementById("donationModal").style.display="flex";
}

document.getElementById("darkModeToggle").onclick=function(){
document.body.classList.toggle("dark-mode");
}

fetch("http://localhost:3000/data")
.then(res=>res.json())
.then(data=>{
document.getElementById("result").innerText=data.message;
});

});


function closeDonation(){
document.getElementById("donationModal").style.display="none";
}


function showPaymentFields(){

document.getElementById("bankFields").classList.add("hidden");
document.getElementById("upiField").classList.add("hidden");
document.getElementById("visitField").classList.add("hidden");

let method=document.getElementById("donationMethod").value;

if(method==="bank"){
document.getElementById("bankFields").classList.remove("hidden");
}

if(method==="upi"){
document.getElementById("upiField").classList.remove("hidden");
}

if(method==="visit"){
document.getElementById("visitField").classList.remove("hidden");
}

}


function confirmDonation(){

let method = document.getElementById("donationMethod").value;

if(method === "bank"){

let amount = document.getElementById("amount").value;

alert(
"✅ Thank you for your donation!\n\n" +
"₹" + amount + " donated successfully to " + selectedNGO +
"\n\nBest wishes from KindBridge ❤️"
);

}

else if(method === "upi"){

let amount = document.getElementById("upiAmount").value;

alert(
"✅ Thank you for your donation!\n\n" +
"₹" + amount + " donated via UPI to " + selectedNGO +
"\n\nBest wishes from KindBridge ❤️"
);

}

else if(method === "visit"){

let date = document.getElementById("visitDate").value;

alert(
"📅 Appointment Confirmed!\n\n" +
"You will meet " + selectedNGO + " on " + date +
"\n\nBest wishes from KindBridge ❤️"
);

}

else{

alert("Please select a payment method.");

}

closeDonation();

}