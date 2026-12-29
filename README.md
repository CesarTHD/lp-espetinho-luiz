# Espetinho's Luiz CWB: cardápio

Página de cardápio com pedido pelo WhatsApp, criada a partir do LP-TEMPLATE.
React 19, Vite, TypeScript e Tailwind CSS 4. Sem backend.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm start        # serve dist/ em http://localhost:3000
```

## O que editar

| Arquivo | Conteúdo |
|---|---|
| `src/config/menu.ts` | Espetinhos, preços, selo "Novo", molhos e formas de pagamento |
| `src/config/site.ts` | WhatsApp, Instagram, endereço, horário, SEO e cores |
| `src/styles/cardapio.css` | Visual da página |

- **Preços:** troque `price: null` pelo valor (ex.: `price: 9.5`). Com todos os itens do pedido precificados, o total aparece sozinho.
- **Horário:** preencha `openingHours` em `site.ts`. Enquanto for `null`, fica oculto.
- **Fotos reais:** substitua `public/images/cardapio/<id>.webp` (fundo transparente, 1400×340).
- **Artes:** `bash arte/gerar.sh` recria as imagens (Python com numpy e Pillow).

## 7. Modo demonstração

Com o modo demonstração ativo (padrão):
- os botões de WhatsApp abrem um aviso, sem redirecionar, para que nenhuma mensagem real seja enviada durante a apresentação. O aviso tem um link discreto "Testar link real", que pode ser removido com `demo.allowRealLinkFromModal: false`;
- o rodapé exibe `demo.footerNotice` e o espaço reservado para os registros legais;
- campos ainda não confirmados aparecem como "A confirmar";
- o rodapé avisa que é um protótipo.

**Para desativar** (versão oficial), use uma das opções:
- em `src/config/site.ts`: `demo.enabled: false` e `seo.noindex: false`; ou
- por variáveis de ambiente, sem mexer no código: `VITE_DEMO_MODE=false` e `VITE_NOINDEX=false`.

Depois rode `npm run build` (ou faça um novo deploy).

## 8. SEO e indexação

- Título, descrição, Open Graph, Twitter Card, canonical, `theme-color` e robots são gerados no build a partir de `site.ts` (plugin `siteMeta` em `vite.config.ts`).
- Com `noindex` ativo, o site recebe `<meta name="robots" content="noindex, nofollow">` e um `robots.txt` com `Disallow: /`.
- Com `noindex` desativado, o build gera `robots.txt` liberado e `sitemap.xml`.
- `VITE_SITE_URL` define a URL usada no canonical e nas imagens do Open Graph. Em protótipos, defina a URL do Railway para que a pré-visualização ao compartilhar o link funcione.

## 9. Publicar no Railway

1. Envie o projeto para um repositório no GitHub.
2. No Railway: **New Project → Deploy from GitHub repo** e selecione o repositório.
3. O Railway detecta o Node e usa o `railway.json`:
   - build: `npm run build`
   - start: `npm start` (o `server.mjs` escuta na porta da variável `PORT`, fornecida pelo Railway)
4. Em **Variables**, se desejar, cadastre:
   ```
   VITE_DEMO_MODE=true
   VITE_NOINDEX=true
   VITE_SITE_URL=https://<seu-servico>.up.railway.app
   ```
   As variáveis `VITE_*` são lidas **durante o build**. Depois de alterá-las, faça um novo deploy.
5. Em **Settings → Networking**, gere um domínio público ou conecte um domínio próprio.

O `server.mjs` já aplica cache longo nos assets com hash, compressão gzip, cabeçalhos básicos de segurança e fallback para `index.html`.
