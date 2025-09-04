function carregar(){
var txt = window.document.getElementById('txt')
var imagem = window.document.getElementById('imagem')
var data = new Date()
var hora = data.getHours()
txt.innerHTML = `Agora são ${hora} horas.`
    if(hora >= 0 && hora < 12){
         imagem.src = 'manha.jpg'
         window.document.body.style.backgroundColor = '#dda448'
    }else if(hora >= 12 && hora < 18){
         imagem.src = 'tarde.jpg'
          window.document.body.style.backgroundColor = '#499DDE'
    } else {
         imagem.src = 'noite.jpg'
         window.document.body.style.backgroundColor = '#19232B'
        }
    }