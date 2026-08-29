const display = document.getElementById("mostra");
const ac = document.getElementById("ac");
const raiz = document.getElementById("raiz");
const parenteses = document.getElementById("parenteses");
const virgula = document.getElementById("virgula");
const delet = document.getElementById("delet");
const igual = document.getElementById("igual");
const abrir = document.getElementById("abrir");
const fechar = document.getElementById("voltar");

// operadores
const divisao = document.getElementById("dividir");
const menos = document.getElementById("menos");
const vezes = document.getElementById("vezes");
const mais = document.getElementById("mais");

// numeral
const sete = document.getElementById("sete");
const oito = document.getElementById("oito");
const nove = document.getElementById("nove");
const quatro = document.getElementById("quatro");
const cinco = document.getElementById("cinco");
const seis = document.getElementById("seis");
const um = document.getElementById("um");
const dois = document.getElementById("dois");
const tres = document.getElementById("tres");
const zero = document.getElementById("zero");

mais.addEventListener("click", () => {display.textContent += "+";});
menos.addEventListener("click", () => {display.textContent += "-";});
vezes.addEventListener("click", () => {display.textContent += "*";});
divisao.addEventListener("click", () => {display.textContent += "/";});

ac.addEventListener("click", () => {display.textContent = "";});

delet.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0, -1);
});

virgula.addEventListener("click", () => {display.textContent += ".";});

parenteses.addEventListener("click", () => {
    let texto = display.textContent;
    let abreCount = (texto.match(/\(/g) || []).length;
    let fechaCount = (texto.match(/\)/g) || []).length;
    
    if (abreCount > fechaCount) {
        display.textContent += ")";
    } else {
        display.textContent += "(";
    }
});

// CORRIGIDO: Mostra "√(" no visor, mas usa "Math.sqrt(" nos bastidores
raiz.addEventListener("click", () => {display.textContent += "√(";});

zero.addEventListener("click", () => {display.textContent += "0";});
um.addEventListener("click", () => {display.textContent += "1";});
dois.addEventListener("click", () => {display.textContent += "2";});
tres.addEventListener("click", () => {display.textContent += "3";});
quatro.addEventListener("click", () => {display.textContent += "4";});
cinco.addEventListener("click", () => {display.textContent += "5";});
seis.addEventListener("click", () => {display.textContent += "6";});
sete.addEventListener("click", () => {display.textContent += "7";});
oito.addEventListener("click", () => {display.textContent += "8";});
nove.addEventListener("click", () => {display.textContent += "9";});

document.addEventListener('keydown', (e) => {
    if(e.key == "1"){
        display.textContent += "1";
    };

     if(e.key == "2"){
        display.textContent += "2";
    };

     if(e.key == "3"){
        display.textContent += "3";
    };

     if(e.key == "4"){
        display.textContent += "4";
    };

     if(e.key == "5"){
        display.textContent += "5";
    };

     if(e.key == "6"){
        display.textContent += "6";
    };

     if(e.key == "7"){
        display.textContent += "7";
    };

     if(e.key == "8"){
        display.textContent += "8";
    };

     if(e.key == "9"){
        display.textContent += "9";
    };

     if(e.key == "0"){
        display.textContent += "0";
    };

     if(e.key == "Backspace"){
        display.textContent = display.textContent.slice(0, -1);
    };

    if(e.key == "."){
        display.textContent += ".";
    };
     if(e.key == "("){
        display.textContent += "(";
    };
     if(e.key == ")"){
        display.textContent += ")";
    };
    if(e.key == "*"){
        display.textContent += "*";
    };

    if(e.key == "/"){
        display.textContent += "/";
    };

    if(e.key == "-"){
        display.textContent += "-";
    };

    if(e.key == "+"){
        display.textContent += "+";
    };

    if(e.key == "Enter"){
        display.textContent = eval(display.textContent);   
    };


});

igual.addEventListener("click", () => {
try {
    // Substitui o símbolo visual "√" por "Math.sqrt" antes de rodar o eval
    let expressao = display.textContent.replace(/√/g, "Math.sqrt");
    let resultado = eval(expressao);

    if (!Number.isFinite(resultado)) {
        display.textContent = "operação inválida";
        return;
    }

    display.textContent = resultado;
} catch (error) {
    display.textContent = "erro";
}
});

abrir.addEventListener("click", () => {
    historico.showModal();
});

fechar.addEventListener("click", () => {
    historico.close();
});

