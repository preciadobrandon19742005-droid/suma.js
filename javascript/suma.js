function sumar(){
//obtemos el valor del primer numero desde el formulario//
 let numero=documento.gelElementByid("numero1").value;
 document.writeln("<h1> Valor de suma de los dos numeros</h1>");
 document.writeln("<br> El valor del primer numero es : " + numero);
//obtemos el valor del sugundo numero desde el formulario//
document.writeln("<h1> valor de la suma de los dos numeros</h1>");
document.writeln("<br> El valor del primer numero es : " + numero1);
document.writeln("<br> El valor del segundo numero es : " + numero2);
let suma = numero1 + numero2;
document.writeln("<br> La suma de " + numero1 + "+" + numero2 + " = " + suma);
//raiz cuadrada//
let raiz= parseFloat(Math.sqrt(suma));
document.writeln("<br> La suma da " + numero1 + "1" + numero2 + "=" + suma);
document.writeln("<br> El valor de la raiz cuadrada de " + suma + "es" + raiz);
}