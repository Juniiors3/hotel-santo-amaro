# 🚀 Guia de Implantação e Publicação — Hotel Santo Amaro

Este guia orienta o processo de implantação em produção do site do **Hotel Santo Amaro** e do **Painel Administrativo de Consultas**.

---

## 🔒 Relatório de Segurança e Anti-SQL Injection

A arquitetura do banco de dados e da API foi construída seguindo as melhores práticas do PostgreSQL e do Supabase:

1. **Proteção Total contra SQL Injection**:
   - **PostgREST Parametrizado**: As solicitações enviadas pelo formulário (`script.js`) para a API REST do Supabase (`/rest/v1/reservation_requests`) utilizam **consultas parametrizadas nativas** (*prepared statements*). Caracteres como `'`, `;`, `--` ou `UNION SELECT` são tratados estritamente como literais de texto e jamais como comandos executáveis.
   - **RPC com Tipagem Forte**: A consulta do painel administrativo (`get_reservation_requests`) recebe `p_password text`. O PostgreSQL compara o valor diretamente sem interpolação de strings nem execução dinâmica (`EXECUTE format(...)`), eliminando vetores de injeção.
2. **Princípio do Menor Privilégio (Least Privilege)**:
   - A role pública (`anon`) tem **exclusivamente permissão de `INSERT`**.
   - `SELECT`, `UPDATE` e `DELETE` diretos na tabela estão revogados para `anon`. Ninguém na internet consegue ler, alterar ou apagar dados diretamente pela URL da API.
3. **Privacidade e LGPD**:
   - Apenas quem fornece a senha correta no painel administrativo tem acesso aos nomes, telefones e datas dos hóspedes.
4. **Proteção contra Search Path Hijacking**:
   - A função RPC está configurada com `set search_path = public`, impedindo que usuários maliciosos sequestrem esquemas do PostgreSQL.
5. **Validação de Integridade (Check Constraints)**:
   - Regras impedem check-out anterior ao check-in e limitam o tamanho dos campos de texto, prevenindo sobrecarga de dados.

---

## 📦 Opções de Hospedagem e Publicação

O site público é desenvolvido em React 19 com Vite/Astryx. O build gera arquivos estáticos em `dist/`; Node.js/npm são necessários para compilar, mas não para servir a saída. O painel administrativo permanece estático.

### Opção 1: Vercel (Recomendada — Grátis e com SSL automático)
1. Importe o repositório em **Add New Project** ou use o CLI `vercel` na pasta do projeto.
2. O `vercel.json` configura o build (`npm run build`), a saída `dist` e cabeçalhos de segurança.
3. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` nas variáveis do projeto se quiser registrar pedidos no Supabase. Use somente a chave pública/publishable.
4. A publicação entrega o site compilado em `dist/` com HTTPS e CDN.

### Opção 2: Netlify
1. Conecte o repositório ao Netlify para executar o comando de build configurado em `netlify.toml` (`npm run build`, saída `dist`). Não publique a pasta fonte como se fosse a saída pronta.
2. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em **Site configuration → Environment variables** se quiser gravar consultas no Supabase. Use apenas a chave pública/publishable.
3. O `netlify.toml` mantém os cabeçalhos de segurança e define cache dos assets compilados.

### Opção 3: Hospedagem Tradicional (cPanel / Hostinger / Locaweb / Apache)
1. Acesse o **Gerenciador de Arquivos** da sua hospedagem.
2. Navegue até a pasta pública (geralmente `public_html` ou `www`).
3. Envie os arquivos:
   - `index.html`
   - `admin.html`
   - `style.css`
   - `script.js`
   - `admin.js`
   - `.htaccess`
4. O arquivo `.htaccess` protegerá arquivos de configuração, ativará compressão GZIP e cabeçalhos de proteção contra cliques indevidos (clickjacking/nosniff).

### Opção 4: Servidor VPS Próprio / Docker
Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` como argumentos de build apenas se quiser gravar consultas; use a chave pública/publishable. Em seguida:
```bash
docker compose up -d --build
```
O Dockerfile instala dependências, compila o React/Vite e serve o conteúdo de `dist/` via Nginx na porta `8080`.

---

## 🛠️ Checklist Final Antes do Lançamento Oficial

- [ ] **WhatsApp Oficial**: Verifique se o número do hotel foi atualizado no `script.js` (linha 8: `const HOTEL_WHATSAPP_NUMBER = '5575999999999';`) e nos links do `index.html`.
- [ ] **Senha do Painel**: A senha padrão configurada é `santoamaro2026`. Se quiser alterá-la, basta alterar no SQL Editor do Supabase na linha `p_password <> 'NOVA_SENHA'` e atualizar o script da migração.
- [ ] **Teste de Reserva**:
  1. Abra o site `index.html`.
  2. Preencha um pedido de reserva no formulário do modal.
  3. Verifique se o pedido aparece imediatamente no `admin.html`.
  4. Teste o botão de contato direto por WhatsApp no painel.
