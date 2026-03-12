const mida = 3;
const midaCasella = 150; // Ahora es más grande
const imatgeURL = 'foto1.jpg'; // Tu archivo


let tauler = [
   [1, 2, 3],
   [4, 5, 6],
   [7, 8, 0]
];


let moviments = 0;
const container = document.getElementById('joc-container');
const marcador = document.getElementById('comptador');
const textMissatge = document.getElementById('missatge');


function crearTaulerDOM() {
   container.innerHTML = '';
   for (let f = 0; f < mida; f++) {
       for (let c = 0; c < mida; c++) {
           const valor = tauler[f][c];
           if (valor !== 0) {
               const div = document.createElement('div');
               div.className = 'peça';
               div.id = `peça-${valor}`;
              
               const filaOriginal = Math.floor((valor - 1) / mida);
               const colOriginal = (valor - 1) % mida;
              
               div.style.backgroundImage = `url('${imatgeURL}')`;
               div.style.backgroundPosition = `-${colOriginal * midaCasella}px -${filaOriginal * midaCasella}px`;
              
               div.onclick = () => intentarMoure(valor);
               container.appendChild(div);
           }
       }
   }
   actualitzarPosicionsVisuals();
}


function actualitzarPosicionsVisuals() {
   for (let f = 0; f < mida; f++) {
       for (let c = 0; c < mida; c++) {
           const valor = tauler[f][c];
           if (valor !== 0) {
               const div = document.getElementById(`peça-${valor}`);
               div.style.transform = `translate(${c * midaCasella}px, ${f * midaCasella}px)`;
           }
       }
   }
}


function intentarMoure(valorPeca) {
   let fPeca, cPeca, fBuit, cBuit;
   for (let f = 0; f < mida; f++) {
       for (let c = 0; c < mida; c++) {
           if (tauler[f][c] === valorPeca) { fPeca = f; cPeca = c; }
           if (tauler[f][c] === 0) { fBuit = f; cBuit = c; }
       }
   }


   if (Math.abs(fPeca - fBuit) + Math.abs(cPeca - cBuit) === 1) {
       tauler[fBuit][cBuit] = valorPeca;
       tauler[fPeca][cPeca] = 0;
       moviments++;
       marcador.innerText = moviments;
       actualitzarPosicionsVisuals();
       comprovarVictoria();
   }
}


function barrejar() {
   textMissatge.innerText = "";
   moviments = 0;
   marcador.innerText = moviments;
  
   // Hacemos 100 movimientos aleatorios para mezclar
   for (let i = 0; i < 100; i++) {
       let fb, cb;
       for(let r=0; r<3; r++) for(let c=0; c<3; c++) if(tauler[r][c]===0){fb=r; cb=c;}
      
       const veins = [];
       if (fb > 0) veins.push({f: fb-1, c: cb});
       if (fb < 2) veins.push({f: fb+1, c: cb});
       if (cb > 0) veins.push({f: fb, c: cb-1});
       if (cb < 2) veins.push({f: fb, c: cb+1});
      
       const triat = veins[Math.floor(Math.random() * veins.length)];
       tauler[fb][cb] = tauler[triat.f][triat.c];
       tauler[triat.f][triat.c] = 0;
   }
   actualitzarPosicionsVisuals();
}


function comprovarVictoria() {
   const estatGuanyador = "1,2,3,4,5,6,7,8,0";
   if (tauler.flat().join(",") === estatGuanyador && moviments > 0) {
       textMissatge.innerText = `¡Victoria! 🎉 ${moviments} moviments.`;
   }
}


// AL CARGAR:
document.getElementById('btn-reset').onclick = barrejar;
crearTaulerDOM();
barrejar(); // <--- Esto hace que empiece ya mezclado al abrir la web
