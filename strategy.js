"use strict";

// Signes reconnus par l'API.
const SIGNS = ["rock", "paper", "scissors"];

// Pour chaque signe, le signe qui le bat.
const BAT = {
  rock: "paper", // la feuille bat la pierre
  paper: "scissors", // les ciseaux battent la feuille
  scissors: "rock", // la pierre bat les ciseaux
};

function chooseSign(lastSign, round) {
  const bossLast = round.boss_last_sign;

  if (!BAT[bossLast]) {
    const possibles = SIGNS.filter((s) => s !== lastSign);
    return possibles[Math.floor(Math.random() * possibles.length)];
  }

  const bossProchain = BAT[bossLast]; // ce que le boss va jouer
  let sign = BAT[bossProchain]; // ce qui le bat

  
  if (sign === lastSign) {
    sign = bossProchain;
  }

  console.log(`Boss a joué ${bossLast}, il va jouer ${bossProchain} -> je joue ${sign}`);
  return sign;
}

module.exports = { SIGNS, chooseSign };
