function entrar(){

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if(usuario === "admin" && senha === "123"){
        document.getElementById("login").style.display = "none";
        document.getElementById("calculadora").style.display = "block";
    }else{
        document.getElementById("erroLogin").innerText = "Usuário ou senha incorretos";
    }

}


function calcular(){

    let a = document.getElementById("a").value;
    let b = document.getElementById("b").value;
    let c = document.getElementById("c").value;

    if(a === "" || b === "" || c === ""){
        document.getElementById("resultado").innerText = "Digite todos os valores!";
        return;
    }

    a = Number(a);
    b = Number(b);
    c = Number(c);

    if(isNaN(a) || isNaN(b) || isNaN(c)){
        document.getElementById("resultado").innerText = "Digite apenas números!";
        return;
    }

    let delta = (b*b) - (4*a*c);

    if(delta < 0){
        document.getElementById("resultado").innerText = "Delta negativo, não existem raízes reais.";
        return;
    }

    let x1 = (-b + Math.sqrt(delta)) / (2*a);
    let x2 = (-b - Math.sqrt(delta)) / (2*a);

    document.getElementById("resultado").innerText =
    "X1 = " + x1 + " | X2 = " + x2;

}