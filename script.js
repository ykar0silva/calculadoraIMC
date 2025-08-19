

function calcular(){
    var peso = document.getElementById("peso").value;
    var altura = document.getElementById("altura").value;

    let resultado = peso / (altura * altura)

    if(resultado >= 18.5 && resultado <= 24.9){
        document.getElementById("resultado").textContent = "IMC: " + resultado + " Peso ideal";
    }else if(resultado < 18.5){
                document.getElementById("resultado").textContent = "IMC: " + resultado + " Abaixo do peso";
            }else {
                document.getElementById("resultado").textContent = "IMC: " + resultado + " Acima do peso";
            }   
}
