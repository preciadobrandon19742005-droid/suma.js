
function sumar(e){
    //obtenemos el valor del primer numero desde el formulario
    let numero1=parseInt(document.getElementById("numero1").value);
    let numero2=parseInt(document.getElementById("numero2").value);
    let operacion=document.getElementById("operacion").value;

    document.writeln("<h1>Valor de la suma de los dos numeros </h1>")
    document.writeln("<br> El valor del primer numero es : "+ numero1);
    document.writeln("<br> El valor del segundo numero es : "+ numero2);
    document.writeln("<br> La operacion seleccionada es : "+ operacion);

    let resultado;
    switch(operacion){
        case "+":
            resultado=numero1+numero2;
            document.writeln("<br> La suma de :" + numero1 + "+" + numero2 + "=" + resultado)
        break;
        case "-":
            resultado=numero1-numero2;
            document.writeln("<br> La resta de :" + numero1 + "-" + numero2 + "=" + resultado)
        break;
        case "*":
            resultado=numero1*numero2;
            document.writeln("<br> La suma de :" + numero1 + "*" + numero2 + "=" + resultado)
        break;
        case "/":
            resultado=numero1/numero2;
            document.writeln("<br> La suma de :" + numero1 + "/" + numero2 + "=" + resultado)
        break;
    }
}