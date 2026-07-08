const form = document.getElementById("feedbackForm");

const list = document.getElementById("feedbackList");

async function loadFeedback(){

const response = await fetch("/api/feedback");

const data = await response.json();

list.innerHTML="";

data.forEach(item=>{

list.innerHTML += `
<div class="feedback">

<h3>${item.name}</h3>

<p><b>Course:</b> ${item.course}</p>

<p><b>Rating:</b> ⭐ ${item.rating}</p>

<p>${item.comments}</p>

</div>
`;

});

}

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const feedback={

name:document.getElementById("name").value,

course:document.getElementById("course").value,

rating:document.getElementById("rating").value,

comments:document.getElementById("comments").value

};

await fetch("/api/feedback",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(feedback)

});

form.reset();

loadFeedback();

});

loadFeedback();