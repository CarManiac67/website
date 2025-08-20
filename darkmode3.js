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

//cambiar el titulo y descripcion del hero section
const hero = document.getElementById("hero")
const tituloHero = document.getElementById("tituloHero")
const descripcionHero = document.getElementById("descripcionHero")
const inputHero = document.getElementById("textoInputHero")

let activoHero = null;

function activarEdicionHero(el) {
  activoHero = el;

  // 1) Garantiza que el input esté dentro del HERO (si estaba en otro lado, lo mueve aquí)
  hero.querySelector(".col-lg-7").appendChild(inputHero);

  // 2) Coloca el input justo debajo del elemento clickeado
  el.insertAdjacentElement("afterend", inputHero);

  // 3) Muestra y enfoca
  inputHero.style.display = "block";
  inputHero.value = ""; // o el.textContent si quieres precargar
  inputHero.focus();

  // 4) Oculta el texto mientras editas
  el.style.display = "none";
}

tituloHero.addEventListener("click", () => activarEdicionHero(tituloHero));
descripcionHero.addEventListener("click", () => activarEdicionHero(descripcionHero));

inputHero.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && activoHero) {
    activoHero.textContent = inputHero.value.trim() || activoHero.textContent;
    inputHero.style.display = "none";
    activoHero.style.display = "block";
    activoHero = null;
  }
});

//cambiar la imagen de portada del hero section

const hero2 = document.getElementById("hero")
const btn = document.getElementById("btnCargar")
const inputFile = document.getElementById("inputFile")
const svg = document.getElementById("icon")

//al presionar se abren los archivos
btn.addEventListener("click", () => {
    inputFile.click()
})

//cuando se selecciona un archivo
inputFile.addEventListener("change", (event) => {
    const file = event.target.files[0]
    if(file){
        const reader = new FileReader()
        reader.onload = function(e){
            hero2.style.backgroundImage = `url(${e.target.result})`
        }
        reader.readAsDataURL(file)
        svg.style.visibility = "hidden"
    }
})

//cambiar imagen del personaje section

const personajes = document.getElementById("character")
const dropdownItem = document.getElementById("addimg")
const inputFileP = document.getElementById("inputFile2")

//al presionar se abren los archivos
dropdownItem.addEventListener("click", () => {
    inputFileP.click()
})

//cuando se selecciona un archivo
inputFileP.addEventListener("change", (event) => {
    const file = event.target.files[0]
    if(file){
        const reader = new FileReader()
        reader.onload = function(e){
            personajes.style.backgroundImage = `url(${e.target.result})`
        }
        reader.readAsDataURL(file)
    }
})



//cambiar el titulo y descripcion de character section
const character = document.getElementById("personajes")
const tituloChar = document.getElementById("nombrePersonaje")
const descripcionChar = document.getElementById("descripcionCharacter")
const inputChar = document.getElementById("inputChar")

let activoChar = null;

function activarEdicionChar(el) {
  activoChar = el;

  // 1) Garantiza que el input esté dentro del HERO (si estaba en otro lado, lo mueve aquí)
  el.insertAdjacentElement("afterend", inputChar)


  // 3) Muestra y enfoca
  inputChar.style.display = "block";
  inputChar.value = ""; // o el.textContent si quieres precargar
  inputChar.focus();

  // 4) Oculta el texto mientras editas
  el.style.display = "none";
}

tituloChar.addEventListener("click", () => activarEdicionChar(tituloChar))
descripcionChar.addEventListener("click", () => activarEdicionChar(descripcionChar))

inputChar.addEventListener("keydown", (e) => {
    if(e.key === "Enter" && activoChar){
        activoChar.textContent = inputChar.value.trim() || activoChar.textContent
        inputChar.style.display = "none"
        activoChar.style.display = "block"
        activoChar = null
    }
})



//crear cards, modificar su titulo y subtitulo


const contenedor = document.getElementById("cardContainer"); // donde van las cards
const btnAgregarCard = document.getElementById("addCard")

let elementoActivo = null

function inicializarCard(card){
    const titulo = card.querySelector(".card-title")
    const subtitulo= card.querySelector(".card-subtitle")
    const input = card.querySelector(".inputCard")
    const img = card.querySelector("img")
    const btnVerMas = card.querySelector(".btnVerMas")
    const inputFile3 = card.querySelector(".inputFile")

    function activarEdicion(el){
        elementoActivo = el
        input.style.display = "block"
        input.value = ""
        input.focus()
        el.style.display = "none"
    }

    titulo.addEventListener("click", () => activarEdicion(titulo))
    subtitulo.addEventListener("click", () => activarEdicion(subtitulo))

    input.addEventListener("keydown", (e) => {
        if(e.key === "Enter" && elementoActivo){
            elementoActivo.textContent = input.value.trim() || elementoActivo.textContent
            input.style.display = "none"
            elementoActivo.style.display = "block"
            elementoActivo = null

        }
    })

    btnVerMas.addEventListener("click", () => {
        inputFile3.click()
    })

    inputFile3.addEventListener("change", (e) => {
        const file = e.target.files[0]
        if(file){
            const reader = new FileReader()
            reader.onload = function(evt){
                img.src = evt.target.result
            }

            reader.readAsDataURL(file)
        }
    })
}

const cardPorDefecto = document.querySelector("#card1")
inicializarCard(cardPorDefecto)

btnAgregarCard.addEventListener("click", () =>{
    crearCard()
})

// Función para crear una nueva card
function crearCard() {
  const nuevaCard = document.createElement("div");

  nuevaCard.classList.add("col-lg", "mb-2");
  nuevaCard.innerHTML = `
  
  <div id="card1" class="card card-hover border-0" style="width: 20rem;">
                      <img src="https://64.media.tumblr.com/4f9d0068faa90c9854b069f7b84763b1/28dd2bdebd3e62c9-e4/s1280x1920/c3c9d4564c314df97580c3f3d1beda9efd162422.pnj" class="card-img-top" alt="">
                      <div class="card-body">
                    <h5 class="card-subtitle" id="subtitle">Subtitulo</h5>
                    <h3 class="card-title" id="title">Titulo</h3>
                     <div class="input-group mb-3">
               <input type="text" class="inputCard" style=" display: none; width: 300px; height: 50px;" placeholder="Escribe algo...">  
            </div>
                  </div>
                  <div class= "d-flex gap-2 mb-3">
                   <a 
                     class="btn btnVerMas ms-3"
                      type="button">Agregar portada</a>
                       <input type="file" accept="image/*" class="inputFile" style="display: none;">
                        <button class="btn btn-sm btnEliminar me-3">Eliminar</button>
                  </div>
                   
            </div>
  `;

  nuevaCard.querySelector(".btnEliminar").addEventListener("click", () => {
    nuevaCard.remove();
  });

  contenedor.appendChild(nuevaCard);
  inicializarCard(nuevaCard);
  inicializarCard(nuevaCard.querySelector(".card")); // activa inputs en la nueva card
}


//crear una nueva seccion character

  function inicializarCardTemplate(cardElement){
    if(!cardElement) return
  const wrapper = cardElement.closest(".col-lg") || cardElement.parentElement
  const cardImg = cardElement.querySelector("img");
  const btnEliminar = cardElement.querySelector(".btnEliminar");
  const verMas = cardElement.querySelector(".btnVerMas");
  const inputFile = cardElement.querySelector(".inputFile2");
  const inputCard2 = cardElement.querySelector(".inputCard2");

  const titulo2 = cardElement.querySelector(".card-title2");
  const subtitulo2 = cardElement.querySelector(".card-subtitle2");


   
   if(btnEliminar && wrapper){
    btnEliminar.addEventListener("click", () => {
    wrapper.remove();
  });
   }
    
   if(verMas && inputFile && cardImg){
     verMas.addEventListener("click", () =>{
        inputFile.click()
     })
      inputFile.addEventListener("change", (e) => {
        const file = e.target.files?.[0]
        if(file){
            const reader = new FileReader()
            reader.onload = function(evt){
                cardImg.src = evt.target.result
            }
            reader.readAsDataURL(file)
        }
    })

   }
    

    function activarInput(targetEl, fallback) {
    if (!inputCard2) return;
    inputCard2.style.display = 'block';
    inputCard2.value = "";
    inputCard2.focus();

    const handler = (e) => {
      if (e.key === 'Enter') {
        targetEl.textContent = inputCard2.value.trim() || fallback;
        inputCard2.style.display = 'none';
        inputCard2.value = '';
        inputCard2.removeEventListener('keydown', handler);
      }
    };
    inputCard2.addEventListener('keydown', handler);
  }

    if(titulo2) titulo2.addEventListener("click", () => activarInput(titulo2, "Titulo"))
    if(subtitulo2) subtitulo2.addEventListener("click", () => activarInput(subtitulo2, "Subtitulo"))
   }

   
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".cardContainer .card").forEach(c => inicializarCardTemplate(c)) 
    })


//agregar seccion usando el template
const template = document.getElementById("characterTemplate")
const wrapper = document.getElementById("contenedorSecciones")
const addSectionBtn = document.getElementById("addsection")

addSectionBtn.addEventListener("click", () =>{
    
    const clone = template.content.cloneNode(true)
    
    const section = clone.querySelector(".character")
    const title = section.querySelector(".character-title")
    const description = section.querySelector(".character-description")
    const inputChar = section.querySelector(".inputChar")
    const inputFile = section.querySelector(".inputFileChar")
    const cardContainer = section.querySelector(".cardContainer")
    const btnEliminarSeccion = section.querySelector(".eliminarSeccion")
     

    btnEliminarSeccion.addEventListener("click", () =>{
      section.remove()
    })
    title.addEventListener("click", () =>{
        inputChar.style.display = "block"
        inputChar.value = ""
        title.style.display = "none"
        inputChar.focus()
    
    inputChar.addEventListener("keydown", (event) =>{
        if(event.key === "Enter"){
           title.textContent = inputChar.value || "nombre del personaje"
        title.style.display = "block"
        inputChar.style.display = "none"  
        }
       
    })

   })

    description.addEventListener("click", () =>{
        inputChar.style.display = "block"
        inputChar.value = ""
        description.style.display = "none"
        inputChar.focus()
    
    inputChar.addEventListener("keydown", (event) =>{
        if(event.key === "Enter"){
           description.textContent = inputChar.value || "descripcion"
        description.style.display = "block"
        inputChar.style.display = "none" 
        }

        
    })

   })

    inputFile.addEventListener("change", (event) =>{
    const file = event.target.files[0]
    
    if(file){
        const reader = new FileReader()
        reader.onload = function(e){
            section.querySelector(".background-image").style.backgroundImage =  `url(${e.target.result})`
        }
        reader.readAsDataURL(file)
    }
   })



     wrapper.appendChild(section)

     const defaultCard = section.querySelector(".cardContainer .card")
     if(defaultCard) inicializarCardTemplate(defaultCard)

const addImgBtn = section.querySelector(".addimg2")
const addCardBtn = section.querySelector(".addCard2")

   addImgBtn.addEventListener("click", () =>{
    inputFile.click()
   })


   addCardBtn.addEventListener("click", () =>{
    const col = document.createElement("div")
    col.classList.add("col-lg", "mb-2")
    col.innerHTML =  `
  <div class="card card-hover border-0" style="width: 20rem;">
                      <img src="https://64.media.tumblr.com/4f9d0068faa90c9854b069f7b84763b1/28dd2bdebd3e62c9-e4/s1280x1920/c3c9d4564c314df97580c3f3d1beda9efd162422.pnj" class="card-img-top" alt="">
                      <div class="card-body">
                    <h5 class="card-subtitle2" id="subtitle">Subtitulo</h5>
                    <h3 class="card-title2" id="title">Titulo</h3>
                     <div class="input-group mb-3">
               <input type="text" class="inputCard2" style=" display: none; width: 300px; height: 50px;" placeholder="Escribe algo...">  
            </div>
                  </div>
                   <div class= "d-flex gap-2 mb-3">
                   <a 
                     class="btn btnVerMas ms-3"
                      type="button">Agregar portada</a>
                       <input type="file" accept="image/*" class="inputFile" style="display: none;">
                        <button class="btn btn-sm btnEliminar me-3">Eliminar</button>
                  </div>
            </div>
  `;

  cardContainer.appendChild(col)
    inicializarCardTemplate(col.querySelector(".card"));


   })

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
