import { db } from "../js/firebase.js";

let lucro = 0;

function simularTrade() {
    const ganho = Math.floor(Math.random() * 100); // lucro aleatório
    lucro += ganho;
    console.log(`💰 [btcBot] Lucro atual: R$${lucro}`);

    // Atualiza Firebase
    updateDoc(doc(db, "bots", "btcBot"), { lucro: lucro })
    .catch(() => setDoc(doc(db, "bots", "btcBot"), { lucro: lucro }));

    setTimeout(simularTrade, 5000); // roda a cada 5 segundos
}

simularTrade();
