let darkmode = localStorage.getItem("darkmode")
const themeSwitch = document.getElementById("theme-switch")

const enableDarkmode = () =>{
    document.body.classList.add("darkmode")
    localStorage.setItem("darkmode","active")
}

const disableDarkmode = () =>{
    document.body.classList.remove("darkmode")
    localStorage.setItem("darkmode",null)
}

if(darkmode === "active") enableDarkmode()

themeSwitch.addEventListener("click", () =>{
    darkmode = localStorage.getItem("darkmode")
   darkmode !== "active" ? enableDarkmode() : disableDarkmode() 
})

//validar formulario

const email = document.getElementById("InputEmail1")
const contraseña = document.getElementById("InputPassword1")
const form = document.getElementById("form")
const errorEmail = document.getElementById("errorEmail")
const errorPassword = document.getElementById("errorPassword")

form.addEventListener("submit", e =>{
    e.preventDefault()
    errorEmail.textContent = ""
    errorPassword.textContent = ""

    let entrar = false
    let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    if(!regexEmail.test(email.value)){
      errorEmail.textContent= "la direccion de email es invalida"
      entrar = true
    }

    if(contraseña.value.length < 8){
       errorPassword.textContent = "la contraseña no es valida"
       entrar = true 
    }

    if(!entrar){

        
        errorEmail.textContent=""
        errorPassword.textContent = ""
        alert("Formulario enviado correctamente")
  
        const modal = bootstrap.Modal.getInstance(document.getElementById("miModal"))
        modal.hide()
        form.reset()
    }

})


