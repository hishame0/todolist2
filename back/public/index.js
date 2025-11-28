const form = document.querySelector("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault(); 
    const data = Object.fromEntries(new FormData(form));
    fetch(`/createUser`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
//   .then(res => res.json())
//   .then(res => console.log(res));res.redirect("/");
.then(res => res.json())
.then(res => {
    console.log(res.message);
    if (res.message == "true"){
        window.location.href = "/";
    }else if (res.message == "false"){
        alert("user exist..");
    }
})
})

