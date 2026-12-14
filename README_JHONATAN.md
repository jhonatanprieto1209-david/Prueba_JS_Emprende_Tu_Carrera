Buenas tardes En este Readme Explico el paso a paso de el como realice las pruebas:


#1 --CARRITO--

Para la funcion de el carrrito lo que hice fue recorrer los productos mediante un pequeño FOR, y como  bien decia el comentario multiplique el precio por la cantidad y a eso le ssume cada resultado, en caso de que la lista estuviese vacia, el total quedaba en 0.

#2 --CONTAR VOCALES--

Paraa las vocales lo primero fue con la funcion match buscar dentro del texto las letras a, e, i, o, u, con  g y i lo que se hacia era buscar las coincidencias ye ignora si se encontraban en mayuscula o minuscula, si no se encontraba ninguna se usaba una lista vacia, al hacer etl node --test, me fije que habia quedado mal al rectificar el error me fije que aplique el .length a la lista vacia, y no a el resultado de lo buscado.

3# --PALINDROMO-- 

Lo Primero fue pasar el texto a minusculas, quitar los espacios y las tildes, ya con esto ll siguiente fue comparar el texto con el mismo texto pero ya escrito al reves con la funcion llamada .reverse

4# --GRUPOS--

Recorri los equipos mediante un FOR y guarde cada nombre en una lista segun el tipo, si el tipo aun no tenia una lista, se la creaba

5# --VALIDACION CORREOS--

Para validar los correos utilice una expresion para verificar de que el correo tuviera texto antes de una @ , texto despues y un punto en el dominio, ademas de que no haya otra @, devolviendo la funcion TRUE si se cumplen las condiciones o FALSE si no.