
/* ==========================================
   FORTNITE BATTLE HUB - SCRIPT PRINCIPAL
   ========================================== */

// Atalho para selecionar elementos HTML
const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => document.querySelectorAll(seletor);

// Mostra uma mensagem temporária na tela
function mostrarToast(mensagem) {
  const container = $("#toastContainer");

  if (!container) {
    console.log(mensagem);
    return;
  }

  const aviso = document.createElement("div");
  aviso.className = "toast";
  aviso.textContent = mensagem;
  container.appendChild(aviso);

  setTimeout(() => aviso.remove(), 3000);
}

// MENU PARA CELULARES
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const aberto = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.textContent = aberto ? "✕" : "☰";
  });

  $$("#mainNav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// BOTÃO DE SOM
const soundToggle = $("#soundToggle");

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    const desligado = soundToggle.dataset.sound !== "on";
    soundToggle.dataset.sound = desligado ? "on" : "off";
    soundToggle.textContent = desligado ? "🔊 Som ligado" : "🔇 Som desligado";
    mostrarToast(
      desligado
        ? "Indicador de som ligado."
        : "Indicador de som desligado."
    );
  });
}

// BOTÃO DE DESTAQUE
const dropButton = $("#dropButton");

if (dropButton) {
  dropButton.addEventListener("click", () => {
    $("#arsenal")?.scrollIntoView({ behavior: "smooth" });
  });
}

// FILTROS DO ARSENAL
const filterButtons = $$(".filter-btn");
const lootCards = $$(".loot-card");

filterButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    botao.classList.add("active");

    const filtro = botao.dataset.filter || "all";

    lootCards.forEach((carta) => {
      const categoria = carta.dataset.category || "";
      carta.hidden = filtro !== "all" && categoria !== filtro;
    });
  });
});

// EQUIPAMENTOS SALVOS
const loadoutItems = $("#loadoutItems");
const loadoutMessage = $("#loadoutMessage");
const clearLoadout = $("#clearLoadout");
const equipamentos = new Map();

$$(".save-item").forEach((botao) => {
  botao.addEventListener("click", () => {
    const nome = botao.dataset.item ||
      botao.closest(".loot-card")?.querySelector("h3")?.textContent.trim() ||
      "Equipamento";

    if (equipamentos.has(nome)) {
      equipamentos.delete(nome);
      botao.textContent = "＋ Equipar";
      mostrarToast(`${nome} removido do equipamento.`);
    } else {
      equipamentos.set(nome, true);
      botao.textContent = "✓ Equipado";
      mostrarToast(`${nome} adicionado ao equipamento.`);
    }

    atualizarEquipamentos();
  });
});

function atualizarEquipamentos() {
  if (loadoutItems) {
    loadoutItems.replaceChildren();

    if (equipamentos.size === 0) {
      const vazio = document.createElement("span");
      vazio.className = "loadout-item";
      vazio.textContent = "Nenhum equipamento selecionado";
      loadoutItems.appendChild(vazio);
    } else {
      equipamentos.forEach((_, nome) => {
        const item = document.createElement("span");
        item.className = "loadout-item";
        item.textContent = "✦ " + nome;
        loadoutItems.appendChild(item);
      });
    }
  }

  if (loadoutMessage) {
    loadoutMessage.textContent =
      `${equipamentos.size} equipamento(s) selecionado(s).`;
  }
}

if (clearLoadout) {
  clearLoadout.addEventListener("click", () => {
    equipamentos.clear();

    $$(".save-item").forEach((botao) => {
      botao.textContent = "＋ Equipar";
    });

    atualizarEquipamentos();
    mostrarToast("Equipamentos limpos.");
  });
}

atualizarEquipamentos();

// DESAFIOS E BARRA DE PROGRESSO
const challengeInputs = $$("#challengeList input[type='checkbox']");
const completedCount = $("#completedCount");
const overallProgress = $("#overallProgress");
const challengeSummaryText = $("#challengeSummaryText");

function atualizarDesafios() {
  const concluidos = [...challengeInputs].filter((item) => item.checked).length;
  const total = challengeInputs.length;
  const porcentagem = total ? (concluidos / total) * 100 : 0;

  if (completedCount) {
    completedCount.textContent = `${concluidos}/${total}`;
  }

  if (overallProgress) {
    overallProgress.style.width = `${porcentagem}%`;
  }

  if (challengeSummaryText) {
    challengeSummaryText.textContent = total
      ? `${Math.round(porcentagem)}% dos desafios concluídos`
      : "Nenhum desafio cadastrado.";
  }

  challengeInputs.forEach((checkbox) => {
    checkbox.closest(".challenge-item")?.classList.toggle(
      "completed",
      checkbox.checked
    );
  });
}

challengeInputs.forEach((checkbox) => {
  checkbox.addEventListener("change", atualizarDesafios);
});

atualizarDesafios();

// ATUALIZAR NICKNAME DO PERFIL
const nicknameInput = $("#nicknameInput");
const updateNickname = $("#updateNickname");
const playerNickname = $("#playerNickname");

if (updateNickname && nicknameInput && playerNickname) {
  updateNickname.addEventListener("click", () => {
    const nome = nicknameInput.value.trim();

    if (!nome) {
      mostrarToast("Digite um nickname primeiro.");
      nicknameInput.focus();
      return;
    }

    if (nome.length > 20) {
      mostrarToast("O nickname deve ter até 20 caracteres.");
      return;
    }

    playerNickname.textContent = nome;
    mostrarToast("Nickname atualizado!");
  });
}

// COPIAR NICKNAME
const copyNickname = $("#copyNickname");

if (copyNickname && playerNickname) {
  copyNickname.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(playerNickname.textContent.trim());
      mostrarToast("Nickname copiado!");
    } catch {
      mostrarToast("Não foi possível copiar automaticamente.");
    }
  });
}

// FORMULÁRIO DE NEWSLETTER
const newsletterForm = $("#newsletterForm");
const emailInput = $("#emailInput");
const newsletterMessage = $("#newsletterMessage");

if (newsletterForm && emailInput && newsletterMessage) {
  newsletterForm.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    newsletterMessage.textContent =
      "Inscrição demonstrativa concluída com sucesso!";
    newsletterForm.reset();
  });
}

// CONTAGEM REGRESSIVA DEMONSTRATIVA
const countdownMinutes = $("#countdownMinutes");
const countdownSeconds = $("#countdownSeconds");
const resetCountdown = $("#resetCountdown");

let segundosRestantes = 15 * 60;
let temporizador = null;

function atualizarContagem() {
  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;

  if (countdownMinutes) {
    countdownMinutes.textContent = String(minutos).padStart(2, "0");
  }

  if (countdownSeconds) {
    countdownSeconds.textContent = String(segundos).padStart(2, "0");
  }

  if (segundosRestantes <= 0) {
    clearInterval(temporizador);
    temporizador = null;
    mostrarToast("A contagem demonstrativa terminou!");
  }
}

function iniciarContagem() {
  if (temporizador) clearInterval(temporizador);

  temporizador = setInterval(() => {
    if (segundosRestantes > 0) {
      segundosRestantes--;
      atualizarContagem();
    }
  }, 1000);
}

if (countdownMinutes && countdownSeconds) {
  atualizarContagem();
  iniciarContagem();
}

if (resetCountdown) {
  resetCountdown.addEventListener("click", () => {
    segundosRestantes = 15 * 60;
    atualizarContagem();
    iniciarContagem();
    mostrarToast("Contagem reiniciada.");
  });
}

// BOTÃO VOLTAR AO TOPO
const backToTop = $("#backToTop");

if (backToTop) {
  function verificarRolagem() {
    backToTop.hidden = window.scrollY < 350;
  }

  window.addEventListener("scroll", verificarRolagem, { passive: true });
  verificarRolagem();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ANO ATUAL AUTOMÁTICO NO RODAPÉ
const currentYear = $("#currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {
  console.log("Fortnite Battle Hub carregado!");
});
