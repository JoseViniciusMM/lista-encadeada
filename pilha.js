class PilhaNo {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class Pilha {
    constructor() {
        this.inicio = null;
    }

    push(valor) {
        let novo = new PilhaNo(valor);
        novo.proximo = this.inicio;
        this.inicio = novo;
    }

    pop() {
        let valor = this.inicio.valor;
        this.inicio = this.inicio.proximo;
        return valor;
    }

    peek() {
        return this.inicio.valor; 
    }

    size() {
        let contador = 0;
        let atual = this.inicio;
        while (atual) {
            contador++;
            atual = atual.proximo;
        }        
        return contador;  
        }

}

let pilha = new Pilha();
pilha.push("A");
pilha.push("B");
pilha.push("C");
pilha.push("D");
pilha.push("E");
pilha.push("F");

console.log("ANTES",pilha)

pilha.pop();
pilha.pop();

console.log("DEPOIS",pilha)

pilha.peek();

console.log("DEPOIS",pilha)

pilha.size();

console.log("DEPOIS",pilha)