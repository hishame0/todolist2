const form = document.querySelector("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    fetch("/verifUser",{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
    }).then(res => res.json())
    .then(res => {
        console.log(res);
        if (res == null){
            alert("user not found");
        }else if (typeof(res) === "number"){
            console.log("okok")
            window.location.href=`/user/${res}`

        }
    })
})