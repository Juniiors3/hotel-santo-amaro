# Hotel Santo Amaro — Cansanção, Bahia

Site institucional e de reservas para o **Hotel Santo Amaro**, desenvolvido com base nas informações do [Google Maps](https://www.google.com/maps/place/Hotel+santo+amaro/@-10.667543,-39.5025691,17z/data=!4m13!1m2!2m1!1zSG90w6lpcw!3m9!1s0x7129bee7873abd1:0x381f4c22dafb9cd7!5m2!4m1!1i2!8m2!3d-10.667543!4d-39.4978055).

---

## 🌟 Características do Projeto

- **Estética Minimalista & Elegante:** Tipografia refinada (*Cormorant Garamond* e *Plus Jakarta Sans*), espaçamento generoso e elementos visuais sutis.
- **Paleta de Cores Neutras & Naturais:**
  - Fundo neutro acolhedor (`#FAFAF8`, `#F5F3EF`)
  - Textos de alto contraste e legibilidade (`#1A1A1A`, `#6B6B6B`)
  - Acentos orgânicos em verde floresta sóbrio (`#2C5F2D`) e toques dourados discretos (`#B8860B`).
- **Foco em Conversão (Call-to-Action):**
  - Barra de reserva rápida no topo (check-in, check-out e hóspedes encaminhados ao formulário de contato).
  - Modal interativo de reserva detalhada.
  - Registro de solicitações no Supabase via Edge Function.
  - Botão flutuante de atendimento via WhatsApp sempre visível.
  - Botão direto para traçar rota e abrir o local no Google Maps.
- **100% Responsivo:** Adaptação para celulares, tablets e telas de computador.
- **Frontend:** React 19 e Vite, com componentes Astryx e tema Neutral; os estilos específicos da identidade do hotel complementam os componentes do design system.

---

## 📍 Informações do Estabelecimento

- **Nome:** Hotel Santo Amaro
- **Cidade:** Cansanção - Bahia
- **Endereço:** Rua Senhora de Santana / Centro — CEP 48840-000
- **Coordenadas:** `-10.667543, -39.4978055`
- **Link Google Maps:** [Ver localização no Google Maps](https://www.google.com/maps/place/Hotel+santo+amaro/@-10.667543,-39.5025691,17z/data=!4m13!1m2!2m1!1zSG90w6lpcw!3m9!1s0x7129bee7873abd1:0x381f4c22dafb9cd7!5m2!4m1!1i2!8m2!3d-10.667543!4d-39.4978055)

---

## 📁 Estrutura de Arquivos

```
hotel santo amaro/
├── index.html       # Página principal do site com formulário de reserva
├── admin.html       # Painel administrativo para consulta de solicitações
├── admin.js         # Lógica de consulta, filtros, métricas e exportação CSV
├── style.css        # Folha de estilos minimalista com variáveis CSS
├── script.js        # Lógica do formulário de reserva, modal, filtros e WhatsApp
└── README.md        # Documentação do projeto
```

---

## ⚠️ Antes de Publicar

As únicas informações verificadas a partir do link fornecido são o nome do estabelecimento e a localização aproximada no Google Maps. O telefone do WhatsApp, tarifas, quartos, comodidades, horários e opiniões não foram confirmados. Confira o arquivo `LEIA-ANTES.md` e substitua os dados demonstrativos no `index.html` e `script.js` antes de publicar. O formulário apenas abre uma mensagem no WhatsApp; não confirma reservas.

## ⚙️ Como Personalizar

### 1. Alterar o número de WhatsApp
No componente `src/App.jsx`, altere a constante `PHONE` para o número oficial com DDI e DDD (somente números). Confira também os links de recuperação de senha em `public/admin.html`.

### 2. Fotos e Imagens
As imagens de demonstração usam URLs do Unsplash no componente `src/App.jsx`. Para usar fotos reais do hotel, atualize os endereços das imagens neste arquivo.

---

## 🚀 Como Executar Localmente

Requer Node.js 20.19+ ou 22.12+ e npm. O site público usa React 19, Vite e componentes Astryx; o painel administrativo continua como uma página estática independente.

```bash
npm install
npm run dev
```

Abra o endereço local mostrado pelo Vite. Para compilar a versão de produção:

```bash
npm run build
npm run preview
```

A saída pronta para deploy fica em `dist/`. Para registrar pedidos no Supabase, configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no ambiente de build. A chave deve ser a chave pública/publishable, nunca uma secret/service-role key. Sem estas variáveis, a consulta ainda abre o WhatsApp, mas não é gravada no painel.
