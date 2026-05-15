const URL_APP = "https://script.google.com/macros/s/AKfycbxMgHM30QDatau3eXG1AzMeD9hfzO8oz0UWqKebd_WytZLgvWUH3Zph2q4G1WeAcCWD/exec";
const form = document.querySelector("#form1");
const FM = document.getElementById("formmessage")
form.action = URL_APP;
function isFilled(details){
    const{name, phone, email}=details;
    if (!name) return false;
    if (!phone) return false;
    if (!email) return false;
    return true;
}
function failed(){
    FM.style.backgroundColor = "red";
    FM.innerHTML = "error"
}
form.addEventListener("submit",async(ev)=>{
    ev.preventDefault();
    const name = document.querySelector("[name=name]");
    const phone = document.querySelector("[name=phone]");
    const email = document.querySelector("[name=email]");
    let details = {
        name:name.value.trim(),
        phone:phone.value.trim(),
        email:email.value.trim()
    }
    if (!isFilled(details)) return;
    let formBody = [];
    for (let property in details) {
        let encodedKey = encodeURIComponent(property);
        let encodedValue = encodeURIComponent(details[property]);
        formBody.push(encodedKey + "=" + encodedValue);
    }
    formBody = formBody.join("&");
    // выполняем отправку данных в Google Apps
    const result = await fetch(URL_APP, {
        method: "POST",
        headers: {
             "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        mode: "cors", //<- оставим по умолчанию
        body: formBody,
    })
    .then((res) => res.json())
    .catch((err) => failed())
    if (result.type === "success") {

        name.value = "";
        phone.value = "";
        email.value = "";
        FM.style.backgroundColor = "green";
        FM.innerHTML = "success"
    }
    if (result.type === "error") {
        failed()
    }
})
document.getElementById("button2").onclick=function(){
    window.location.href="index.html"
}