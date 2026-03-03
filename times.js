let times = [
  {
    "nome": "Palmeiras",
    "vitorias": 8,
    "derrotas": 2,
    "empates": 4,
    
  },
  {
    "nome": "corinthias",
    "vitorias": 5,
    "derrotas": 9.,
    "empates": 1, 
   
  },
  {
    "nome": "São paulo",
    "vitorias": 4,
    "derrotas": 2,
    "empates": 3,
    
  },
  {
    "nome": "santos",
    "vitorias": 7,
    "derrotas": 2,
    "empates": 3,
    
  },
]

console.log(times)

const prompt = require('prompt-sync')();
const timeBuscado = prompt("qual time do paulistao voce deseja?")
if (times.includes){
    console.log(`${timeBuscado} está na lista de times do paulistão`) 
    } else {
        console.log(`${timeBuscado} não esta lista de paulistão`)
    }

  
    const vitorias = 3;
    const derrotas = 0;
    const empates = 1
