# PROFLUX Enterprise AI - Protótipo Operacional

Protótipo web navegável do PROFLUX para demonstração comercial e validação de fluxo.

## Como abrir

Abra o arquivo `index.html` no navegador.

Também pode rodar um servidor local:

```powershell
python -m http.server 5173
```

Depois acesse:

```text
http://localhost:5173
```

## O que já funciona no protótipo

- Dashboard executivo com alertas e O.S. clicável.
- Criação de nova S.S. com modal.
- Aprovação de S.S. e geração de O.S.
- Kanban de O.S. com cards clicáveis.
- Tela O.S. 360 com abas.
- Tarefas internas por função.
- Solicitação de peça dentro da O.S.
- Fluxo de aprovação, transferência e compra.
- Alertas da IA sobre risco de atraso.
- Checklists de devolução, recebimento, teste e liberação.
- Checklist IA dinâmico conforme texto do usuário.
- RCA com sugestão da IA.
- Impressão completa da O.S. em nova janela.
- Mock store persistente via `localStorage`.

## Próxima etapa profissional

Transformar este protótipo em aplicação React/Next.js e conectar:

- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage para fotos/evidências
- Vercel para deploy
- GitHub para versionamento
