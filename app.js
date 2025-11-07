// ------------------ EJERCICIO 3: Redondeo de precios ------------------
function redondeos(precio){
  return {
    abajo: Math.floor(precio),
    arriba: Math.ceil(precio),
    normal: Math.round(precio)
  };
}
console.log("3) Redondeo 12.49 →", redondeos(12.49));
console.log("3) Redondeo 12.5 →", redondeos(12.5));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 4: Número aleatorio en un rango ------------------
function numeroAleatorio(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("4) Aleatorio entre 10 y 15 →", numeroAleatorio(10, 15));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 5: Lanzamiento de dos dados ------------------
function lanzarDados(){
  const d1 = numeroAleatorio(1, 6);
  const d2 = numeroAleatorio(1, 6);
  return { d1, d2, suma: d1 + d2 };
}
console.log("5) Dados →", lanzarDados());
console.log("────────────────────────────────");

// ------------------ EJERCICIO 6: Potencias y raíces ------------------
function potenciasYRaices(n){
  return { cuadrado: n**2, cubo: n**3, raiz: Math.sqrt(n) };
}
console.log("6) Potencias y raíces de 9 →", potenciasYRaices(9));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 7: Grados ↔ Radianes y seno/coseno ------------------
function gradosARadianes(g){ return g * Math.PI / 180; }
function radianesAGrados(r){ return r * 180 / Math.PI; }
function senoCoseno(g){
  const r = gradosARadianes(g);
  return { seno: Math.sin(r).toFixed(3), coseno: Math.cos(r).toFixed(3) };
}
console.log("7) 180° →", gradosARadianes(180).toFixed(3), "rad");
console.log("7) π rad →", radianesAGrados(Math.PI).toFixed(3), "°");
console.log("7) Seno/coseno 60° →", senoCoseno(60));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 8: Contraseña numérica aleatoria ------------------
function generarPassword(){
  let p = "";
  for(let i = 0; i < 6; i++) p += numeroAleatorio(0, 9);
  return p;
}
console.log("8) Contraseña numérica →", generarPassword());
console.log("────────────────────────────────");

// ------------------ EJERCICIO 9: Distancia entre dos puntos ------------------
function distanciaPuntos(x1, y1, x2, y2){
  const d = Math.hypot(x2 - x1, y2 - y1);
  const d1 = Math.hypot(x1, y1);
  const d2 = Math.hypot(x2, y2);
  return { distancia: d, d1Origen: d1, d2Origen: d2, sumaOrigen: d1 + d2 };
}
console.log("9) Distancia (3,4)-(6,8) →", distanciaPuntos(3, 4, 6, 8));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 10: Normalización de calificaciones ------------------
function normalizar(arr){
  const m = Math.max(...arr);
  return arr.map(v => (v / m).toFixed(2));
}
console.log("10) Normalizar [12,15,20] →", normalizar([12, 15, 20]));
console.log("────────────────────────────────");

// ------------------ EJERCICIOS 11–12: Clase Producto con encapsulación ------------------
class Producto{
  #precio; #stock;
  constructor(nombre, precio, stock){
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }
  get precio(){ return `$${this.#precio.toFixed(2)}`; }
  set precio(v){
    const n = Number(v);
    if(!n || n <= 0) throw Error("Precio inválido");
    this.#precio = n;
  }
  get stock(){ return this.#stock; }
  set stock(v){
    const n = Number(v);
    if(!Number.isInteger(n) || n < 0) throw Error("Stock inválido");
    this.#stock = n;
  }
  vender(c){ if(c <= this.#stock) this.#stock -= c; }
}
const prod = new Producto("Teclado", 120.5, 10);
prod.vender(3);
console.log("11–12) Producto:", prod.nombre, prod.precio, "Stock:", prod.stock);
console.log("────────────────────────────────");

// ------------------ EJERCICIO 13: Herencia Figura → Cuadrado / Triángulo ------------------
class Figura{ area(){} perimetro(){} }
class Cuadrado extends Figura{
  constructor(l){ super(); this.l = l; }
  area(){ return this.l**2; }
  perimetro(){ return 4 * this.l; }
}
class Triangulo extends Figura{
  constructor(b, h, a, b2, c){ super(); this.b = b; this.h = h; this.a = a; this.b2 = b2; this.c = c; }
  area(){ return (this.b * this.h) / 2; }
  perimetro(){ return this.a + this.b2 + this.c; }
}
console.log("13) Cuadrado 5 → Área:", new Cuadrado(5).area(), "Perímetro:", new Cuadrado(5).perimetro());
console.log("13) Triángulo →", new Triangulo(10,6,5,6,7).area(), "y", new Triangulo(10,6,5,6,7).perimetro());
console.log("────────────────────────────────");

// ------------------ EJERCICIOS 14–15: Herencia Usuario → Cliente / Admin ------------------
class Usuario{
  constructor(n,e){ this.n = n; this.e = e; }
  mostrar(){ return `${this.n}<${this.e}>`; }
}
class Cliente extends Usuario{
  constructor(n,e,f){ super(n,e); this.f = f; }
  mostrar(){ return `Cliente:${super.mostrar()} Nivel:${this.f}`; }
}
class Admin extends Usuario{
  constructor(n,e,p){ super(n,e); this.p = p; }
  mostrar(){ return `Admin:${super.mostrar()} Permisos:${this.p.join(",")}`; }
}
const users = [
  new Cliente("Ana","ana@mail",4),
  new Admin("Luis","luis@mail",["crear","editar","eliminar"])
];
console.log("14–15) Usuarios:");
users.forEach(u => console.log("→", u.mostrar()));
console.log("────────────────────────────────");

// ------------------ EJERCICIO 16: Herencia Empleado → Programador → Senior ------------------
class Empleado{ constructor(n,s){ this.n = n; this.s = s; } calcular(){ return this.s; } }
class Programador extends Empleado{ calcular(){ return this.s * 1.1; } }
class Senior extends Programador{ calcular(){ return this.s * 1.25; } }
console.log("16) Sueldo Programador:", new Programador("Eva",4000).calcular());
console.log("16) Sueldo Senior:", new Senior("Raúl",4000).calcular());
console.log("────────────────────────────────");

// ------------------ EJERCICIO 17: Cuenta, Ahorro, Corriente (corregido) ------------------
class Cuenta{
  #saldo;
  constructor(s){ this.#saldo = s; }
  get saldo(){ return this.#saldo; }
  depositar(m){ if(m > 0) this.#saldo += m; }
  retirar(m){
    if(m > 0 && m <= this.#saldo){ this.#saldo -= m; return true; }
    return false;
  }
  _setSaldoDirecto(n){ this.#saldo = n; } // permite ajuste interno
}
class Ahorro extends Cuenta{}
class Corriente extends Cuenta{
  constructor(s,l){ super(s); this.l = l; }
  retirar(m){
    if(m <= 0) return false;
    const saldoRestante = this.saldo - m;
    if (saldoRestante < -this.l) return false;
    this._setSaldoDirecto(saldoRestante);
    return true;
  }
}
const a = new Ahorro(100), c = new Corriente(50,100);
c.retirar(120);
console.log("17) Ahorro:", a.saldo, "Corriente:", c.saldo);
console.log("────────────────────────────────");

// ------------------ EJERCICIO 18: Carrito con productos (corregido) ------------------
class Carrito{
  constructor(){ this.items = []; }
  agregar(precio, cantidad){ this.items.push({precio, cantidad}); }
  total(){
    return this.items.reduce((t,i) => t + (Number(i.precio)||0)*(Number(i.cantidad)||0), 0);
  }
}
const car = new Carrito();
car.agregar(50, 2);
car.agregar(15, 1);
console.log("18) Carrito total →", car.total());
console.log("────────────────────────────────");

// ------------------ EJERCICIO 19: Polimorfismo Notificación → Email / SMS / Push ------------------
class Notificacion{ enviar(){} }
class Email extends Notificacion{
  constructor(a,m){ super(); this.a = a; this.m = m; }
  enviar(){ return `Email a ${this.a}: ${this.m}`; }
}
class SMS extends Notificacion{
  constructor(a,m){ super(); this.a = a; this.m = m; }
  enviar(){ return `SMS a ${this.a}: ${this.m}`; }
}
class Push extends Notificacion{
  constructor(d,m){ super(); this.d = d; this.m = m; }
  enviar(){ return `Push ${this.d}: ${this.m}`; }
}
const notis = [
  new Email("ana@mail","Bienvenida"),
  new SMS("999","Código"),
  new Push("Pixel","Nuevo mensaje")
];
console.log("19) Notificaciones:");
notis.forEach(n => console.log("→", n.enviar()));
console.log("────────────────────────────────");
