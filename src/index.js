const readline = require('readline');

const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
};

const player2 = {
    NOME: "Luigi",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
};

const player3 = {
    NOME: "Peach",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 2,
    PONTOS: 0,
};

const player4 = {
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
};

const player5 = {
    NOME: "Yoshi",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 4,
    PODER: 3,
    PONTOS: 0,
};

const player6 = {
    NOME: "Donkey Kong",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
};

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

async function getRamdomBlock() {
    let ramdom = Math.random();
    let result

    switch (true) {
        case ramdom < 0.33:
            result = "RETA"
            break;
        case ramdom < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"

    }
    return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
}

async function playRaceEngine(character1, character2) {

    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}🏁`);

        //sortear bloco
        let block = await getRamdomBlock();
        console.log(`Bloco sorteado: ${block}`);

        //rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTesteSkill1 = 0;
        let totalTesteSkill2 = 0;

        if (block === "RETA") {
            totalTesteSkill1 = character1.VELOCIDADE + diceResult1;
            totalTesteSkill2 = character2.VELOCIDADE + diceResult2;

            await logRollResult(character1.NOME, "RETA", diceResult1, character1.VELOCIDADE);
            await logRollResult(character2.NOME, "RETA", diceResult2, character2.VELOCIDADE);

            if (totalTesteSkill1 > totalTesteSkill2) {
                console.log(`${character1.NOME} marcou um ponto!\n`);
                character1.PONTOS++;
            } else if (totalTesteSkill2 > totalTesteSkill1) {
                console.log(`${character2.NOME} marcou um ponto!\n`);
                character2.PONTOS++;
            } else {
                console.log("Empate na reta! Nenhum ponto foi marcado.\n");
            }
        }

        if (block === "CURVA") {
            totalTesteSkill1 = character1.MANOBRABILIDADE + diceResult1;
            totalTesteSkill2 = character2.MANOBRABILIDADE + diceResult2;

            await logRollResult(character1.NOME, "manobrabilidade", diceResult1, character1.MANOBRABILIDADE);
            await logRollResult(character2.NOME, "manobrabilidade", diceResult2, character2.MANOBRABILIDADE);

            if (totalTesteSkill1 > totalTesteSkill2) {
                console.log(`${character1.NOME} marcou um ponto!\n`);
                character1.PONTOS++;
            } else if (totalTesteSkill2 > totalTesteSkill1) {
                console.log(`${character2.NOME} marcou um ponto!\n`);
                character2.PONTOS++;
            } else {
                console.log("Empate na curva! Nenhum ponto foi marcado.\n");
            }
        }
        if (block === "CONFRONTO") {
            let powerResult1 = character1.PODER + diceResult1;
            let powerResult2 = character2.PODER + diceResult2;

            console.log(`${character1.NOME} confrontou com ${character2.NOME}🚨!`);

            await logRollResult(character1.NOME, "poder", diceResult1, character1.PODER);
            await logRollResult(character2.NOME, "poder", diceResult2, character2.PODER);

            if (powerResult1 > powerResult2) {
                if (character2.PONTOS > 0) {
                    console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu um ponto! 🐢`);
                    character2.PONTOS--;
                } else {
                    console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} não perdeu pontos pois já estava zerado! 🐢`);
                }
            } else if (powerResult2 > powerResult1) {
                if (character1.PONTOS > 0) {
                    console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu um ponto! 🐢`);
                    character1.PONTOS--;
                } else {
                    console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} não perdeu pontos pois já estava zerado! 🐢`);
                }
            } else {
                console.log("Empate no confronto! Ninguém perde pontos.");
            }

        }

        console.log("------------------------------\n");

    }
}

async function declareWinner(character1, character2) {
    console.log("Resuldado final:");
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);
    if (character1.PONTOS > character2.PONTOS) {
        console.log(`🏆 ${character1.NOME} é o vencedor! Parabéns!🏆`);
    } else if (character2.PONTOS > character1.PONTOS) {
        console.log(`🏆 ${character2.NOME} é o vencedor! Parabéns!🏆`);
    } else {
        console.log("Empate! ❌");
    }
}

(async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const players = [player1, player2, player3, player4, player5, player6];

    console.log("🎮 Escolha os personagens para a corrida:");
    players.forEach((p, i) => console.log(`${i + 1}. ${p.NOME}`));

    const ask = (query) => new Promise(resolve => rl.question(query, resolve));

    const p1Index = await ask('\nEscolha o número do Jogador 1: ');
    const p2Index = await ask('Escolha o número do Jogador 2: ');

    const character1 = players[parseInt(p1Index) - 1];
    const character2 = players[parseInt(p2Index) - 1];

    if (character1 && character2) {
        console.log(`\n🏁🚨 Corrida entre ${character1.NOME} e ${character2.NOME} começando...🚨🏁\n`);
        await playRaceEngine(character1, character2);
        await declareWinner(character1, character2);
    } else {
        console.log("❌ Seleção inválida!");
    }

    rl.close();
})();
