let slideElement = document.querySelector("#slider");
let buttonElement = document.querySelector("#buttonGerar");
let valorElement = document.querySelector("#valor");
let senhaElement = document.querySelector("#password");
let containerElement = document.querySelector("#container-password");
let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
let novaSenha = "";
const tooltipElement = document.querySelector('.tooltip');
const copisenhaElement = document.querySelector('.copisenha');


valorElement.innerHTML = slideElement.value;

slideElement.addEventListener("input", function() {
    valorElement.innerHTML = this.value;
});

function gerarSenha() {
    let senha = "";
    for (let i = 0, n = charset.length; i < slideElement.value; ++i) {
        senha += charset.charAt(Math.floor(Math.random() * n));
    }
    containerElement.classList.remove("hide");
    senhaElement.innerHTML = senha;

    
}function copiarSenha() {
    navigator.clipboard.writeText(senhaElement.innerText);

}

tooltipElement.addEventListener('click', function() {
  tooltipElement.style.display = 'none';
  copisenhaElement.style.display = 'block';
});

passwordElement.addEventListener('click', function() {
  tooltipElement.style.display = 'none';
  copisenhaElement.style.display = 'block';
});



