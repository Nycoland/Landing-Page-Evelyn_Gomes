// script.js

// 1. Lógica para os botões de PACIENTES (Landing Page)
const linkPacientes = `https://wa.me/${CONFIG.WHATSAPP_PACIENTES}?text=${encodeURIComponent(CONFIG.MSG_PACIENTES)}`;
const botoesPacientes = document.querySelectorAll(".whatsapp-btn");

botoesPacientes.forEach(botao => {
    botao.href = linkPacientes;
    botao.target = "_blank";
});

// 2. Lógica para os botões da MENTORIA (Página Diamante)
const linkMentoria = `https://wa.me/${CONFIG.WHATSAPP_MENTORIA}?text=${encodeURIComponent(CONFIG.MSG_MENTORIA)}`;
const botoesMentoria = document.querySelectorAll(".whatsapp-mentoria-btn");

botoesMentoria.forEach(botao => {
    botao.href = linkMentoria;
    botao.target = "_blank";
});