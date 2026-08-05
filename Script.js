// ======================================
// SKILLLINK JAVASCRIPT
// ======================================

// ---------- DEFAULT PROFESSIONALS ----------

const defaultProfessionals = [

{
id:1,
fullname:"John Smith",
profession:"Software Engineer",
university:"University of Lagos",
school:"",
experience:"5 Years",
skills:"HTML, CSS, JavaScript",
email:"john@skilllink.com",
phone:"08012345678",
location:"Lagos",
about:"Experienced Software Engineer specializing in modern web development.",
photo:"https://randomuser.me/api/portraits/men/41.jpg"
},

{
id:2,
fullname:"Sarah Johnson",
profession:"Graphic Designer",
university:"Ahmadu Bello University",
school:"",
experience:"4 Years",
skills:"Photoshop, Illustrator, UI/UX",
email:"sarah@skilllink.com",
phone:"08087654321",
location:"Abuja",
about:"Creative Graphic Designer with strong branding experience.",
photo:"https://randomuser.me/api/portraits/women/31.jpg"
},

{
id:3,
fullname:"David Musa",
profession:"Cybersecurity Analyst",
university:"Newgate University",
school:"",
experience:"3 Years",
skills:"Networking, Linux, Ethical Hacking",
email:"david@skilllink.com",
phone:"08123456789",
location:"Minna",
about:"Cybersecurity Analyst protecting businesses against cyber threats.",
photo:"https://randomuser.me/api/portraits/men/22.jpg"
}

];

// ---------- LOCAL STORAGE ----------

let professionals =
JSON.parse(localStorage.getItem("professionals")) || [];

defaultProfessionals.forEach(function(person){

if(!professionals.some(function(p){

return Number(p.id)===Number(person.id);

})){

professionals.push(person);

}

});

localStorage.setItem(
"professionals",
JSON.stringify(professionals)
);

// ---------- IMAGE PREVIEW ----------

const photo=document.getElementById("photo");

if(photo){

photo.addEventListener("change",function(){

const reader=new FileReader();

reader.onload=function(e){

document.getElementById("photoPreview").src=e.target.result;

};

if(photo.files.length>0){

reader.readAsDataURL(photo.files[0]);

}

});

}

// ---------- REGISTER ----------

const registerForm=document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault();

let professionals=
JSON.parse(localStorage.getItem("professionals")) || [];

const professional={

id:Date.now(),

fullname:document.getElementById("fullname").value,

profession:document.getElementById("profession").value,

university:document.getElementById("university").value,

school:document.getElementById("school").value,

experience:document.getElementById("experience").value,

skills:document.getElementById("skills").value,

email:document.getElementById("email").value,

phone:document.getElementById("phone").value,

location:document.getElementById("location").value,

about:document.getElementById("about").value,

photo:document.getElementById("photoPreview").src

};

professionals.push(professional);

localStorage.setItem(
"professionals",
JSON.stringify(professionals)
);

alert("Profile created successfully!");

window.location.href="professionals.html";

});

}
// ======================================
// DISPLAY PROFESSIONALS
// ======================================

const professionalContainer = document.getElementById("professionalContainer");

if (professionalContainer) {

    let professionals =
    JSON.parse(localStorage.getItem("professionals")) || [];

    professionalContainer.innerHTML = "";

    professionals.forEach(function(person){

        professionalContainer.innerHTML += `

        <div class="card">

            <img src="${person.photo}" alt="${person.fullname}">

            <h3>${person.fullname}</h3>

            <p>${person.profession}</p>

            <span>${person.university}</span>

            <button onclick="viewProfile(${person.id})">

                View Profile

            </button>

        </div>

        `;

    });

}

// ======================================
// SEARCH PROFESSIONALS
// ======================================

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(function(card){

let text=card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// ======================================
// VIEW PROFILE
// ======================================

function viewProfile(id){

localStorage.setItem("selectedProfile",id);

window.location.href="profile.html";

}

// ======================================
// LOAD PROFILE
// ======================================

const profile=document.getElementById("profile");

if(profile){

let id=Number(localStorage.getItem("selectedProfile"));

let professionals=
JSON.parse(localStorage.getItem("professionals")) || [];

let person=professionals.find(function(p){

return Number(p.id)===id;

});

if(person){

profile.innerHTML=`

<img src="${person.photo}" alt="${person.fullname}">

<h2>${person.fullname}</h2>

<hr>

<p><strong>Profession:</strong> ${person.profession}</p>

<p><strong>University:</strong> ${person.university}</p>

<p><strong>Other School:</strong> ${person.school || "Not Provided"}</p>

<p><strong>Experience:</strong> ${person.experience}</p>

<p><strong>Skills:</strong> ${person.skills}</p>

<p><strong>Email:</strong> ${person.email}</p>

<p><strong>Phone:</strong> ${person.phone}</p>

<p><strong>Location:</strong> ${person.location}</p>

<p><strong>About Me</strong></p>

<p>${person.about}</p>

`;

}else{

profile.innerHTML=`

<h2 style="text-align:center;">Profile Not Found</h2>

<p style="text-align:center;">
The requested professional does not exist.
</p>

`;

}

}
// ======================================
// FINISHING TOUCHES
// ======================================

// Ensure featured professionals exist only once
(function () {

    let professionals =
    JSON.parse(localStorage.getItem("professionals")) || [];

    defaultProfessionals.forEach(function(defaultPerson){

        const exists = professionals.some(function(person){

            return Number(person.id) === Number(defaultPerson.id);

        });

        if(!exists){

            professionals.unshift(defaultPerson);

        }

    });

    localStorage.setItem(
        "professionals",
        JSON.stringify(professionals)
    );

})();

// ======================================
// RESET PHOTO PREVIEW AFTER REGISTRATION
// ======================================

if(registerForm){

registerForm.addEventListener("reset",function(){

const preview=document.getElementById("photoPreview");

if(preview){

preview.src="https://via.placeholder.com/180";

}

});

}

// ======================================
// DEFAULT PHOTO IF NONE IS PROVIDED
// ======================================

document.addEventListener("DOMContentLoaded",function(){

const images=document.querySelectorAll("img");

images.forEach(function(img){

img.onerror=function(){

this.src="https://via.placeholder.com/300x300?text=No+Photo";

};

});

});