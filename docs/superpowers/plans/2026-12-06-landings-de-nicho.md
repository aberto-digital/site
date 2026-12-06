# Landings de nicho Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans.

**Goal:** trocar as 4 páginas de segmento por landings de negócios de exemplo com faixa azul da abertodigital no fim.
**Architecture:** site estático; cada pasta tem `index.html` próprio, com CSS inline do ramo, mais `nicho.css`/`nicho.js` compartilhados só para a faixa azul e a continha. Demo via iframe de `app.abertodigital.com/experiencia/`.
**Tech Stack:** HTML/CSS/JS puro, Playwright para checagem visual.
**Spec:** docs/superpowers/specs/2026-12-06-landings-de-nicho-design.md

## Global Constraints
- Português do Brasil; WhatsApp `https://wa.me/5511991233627`; 1 reunião de consultoria e estratégia por mês.
- Continha de padaria com iFood só em `alimentos-bebidas`; premissas editáveis e visíveis.
- Wallet, raspadinha e NFC com selo "Novo"; página avisa "em implantação".
- Aviso discreto "Site de exemplo" em cada landing modelo; fotos de banco (Unsplash), como Naja.

## Review Focus
- Celular 390px sem rolagem horizontal. Continha com campo vazio ou zero não mostra NaN. Iframe fecha com Esc e devolve o foco. Links do WhatsApp com texto do segmento.

### Task 1: Faixa azul compartilhada
**Files:** Modify `nicho.css`, `nicho.js`.
**Produces:** classe `.faixa-ad` (pitch, parceiro, WhatsApp) e `calcula()` por `data-conta`.
- [ ] Extrair a faixa do gerador atual para blocos reutilizáveis; teste: `node` Playwright confere 0 erros de console.
- [ ] Commit.

### Task 2: Hamburgueria modelo (`alimentos-bebidas`)
**Files:** Modify `alimentos-bebidas/index.html`.
- [ ] Landing no estilo da Detroit Burger com demo embutida e faixa azul com continha iFood, wallet/raspadinha, NFC.
- [ ] Screenshot desktop e 390px; sem NaN com campos zerados. Commit.

### Task 3: Studio de estética (`beleza-bem-estar`) e Oficina (`manutencao-servicos`)
**Files:** Modify as duas `index.html`.
- [ ] Landings modelo com demo (agendamento / orçamento) e faixa azul com a conta "custo de não ter o serviço".
- [ ] Screenshots. Commit.

### Task 4: Indústrias (`industrias-empresas`)
**Files:** Modify `industrias-empresas/index.html`.
- [ ] Página estratégica: IA nos processos internos, novos leads, pré-atendimento, CRM, parceiro e WhatsApp.
- [ ] Screenshot. Commit, PR, aguardar "pode fazer o deploy".
