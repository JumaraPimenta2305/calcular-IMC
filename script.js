function calcularIMC(){
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let imc = peso / (altura * altura);
    document.getElementById("valor-imc").innerText = imc.toFixed(2);

    if(imc < 18.5){
        document.getElementById("classificacao").innerText = "Magraza"
    }else if(imc <25){
        document.getElementById("classificacao").innerText = "Normal"
    }else if(imc < 30){
        document.getElementById("classificacao").innerText = "Sobrepeso"
    }else if(imc < 40){
        document.getElementById("classificacao").innerText = "Obesidade"
    }else{
        document.getElementById("classificacao").innerText = "Obesidade grave"
    }
}