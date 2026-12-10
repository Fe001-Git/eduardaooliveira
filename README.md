# Eduarda Oliveira — Landing page / Mídia-kit

Site estático (HTML + CSS + JavaScript puro, sem build e sem framework). Basta abrir o `index.html` ou publicar a pasta no GitHub Pages.

## Estrutura

```
index.html            página inteira (conteúdo e textos)
css/style.css         todo o visual, animações e responsividade
css/fonts.css         @font-face das fontes locais
js/app.js             rolagem suave, vinheta, menu, carrosséis, contadores, modal do WhatsApp
js/lenis.min.js       Lenis 1.1.20 (rolagem suave, licença MIT)
assets/img/           hero.jpg, sobre.jpg, foto-1..7.jpg (portfólio), instagram-print.jpg
assets/fonts/         Bodoni Moda e Manrope (woff2, licença SIL OFL)
assets/favicon.svg    ícone da aba
media/                v1..v8.mp4 (vídeos) e v1..v8.jpg (capa de cada vídeo)
.nojekyll             evita processamento do Jekyll no GitHub Pages
```

## Como publicar no GitHub Pages

1. Crie um repositório e envie **todo o conteúdo desta pasta** (o `index.html` precisa ficar na raiz, ao lado de `css`, `js`, `assets` e `media`).
2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. Aguarde 1–2 minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
4. Domínio próprio (opcional): em Pages, preencha **Custom domain** e aponte o DNS.

Para testar no computador, abra `index.html` direto no navegador (funciona sem servidor).

## Paleta de cores (variáveis em `css/style.css`, no `:root`)

| Variável | Cor | Uso |
|---|---|---|
| `--bg` | `#faf9f7` | fundo da página |
| `--ink` | `#1a1214` | texto principal |
| `--wine` | `#8f1428` | cor da marca: botões, títulos em destaque, menu e vinheta |
| `--gold` | `#a8742a` | detalhe dourado (linha "Lifestyle", bullets) |
| `--mute` | `#6a5d60` | texto secundário |
| `--line` | `#e2dcd8` | linhas e bordas |
| `--on` | `#fff` | texto sobre vinho |

Extras usados em detalhes: dourado claro `#e9c98f` (vinheta/menu) e vinho escuro `#5b0a18` (sombra 3D dos botões).

## Tipografia

- Títulos: **Bodoni Moda** (400 e 500, normal e itálico)
- Texto e botões: **Manrope** (400, 500 e 600)
- Fontes hospedadas na pasta `assets/fonts` (nenhuma chamada externa).

## O que editar

| Quero mudar… | Onde |
|---|---|
| Título do hero ("Criadora de conteúdo & modelo") | `index.html`, dentro de `<h1>` |
| Frase da vinheta ("Moda • Beleza • Lifestyle") | `index.html`, `<span class="intro-k">` |
| Textos de Sobre, Serviços, Métricas e Contato | `index.html` |
| Números das métricas | `index.html`, atributo `data-to` de cada `.mv` (ex.: `data-to="15"`, `data-suf=" mil"`) |
| WhatsApp (número e mensagem padrão) | `js/app.js`, função `waCheck` (`https://wa.me/5585989171717?text=...`) |
| Instagram e e-mail | `index.html`, seção `#contato` |
| Serviços do formulário do WhatsApp | `index.html` (botões `.pick`) e o objeto `SVC` em `js/app.js` |
| Fotos | substitua os arquivos em `assets/img/` mantendo os nomes |
| Vídeos | substitua `media/vN.mp4` e a capa `media/vN.jpg` (formato vertical 9:16, H.264, sem áudio, ~12 s) |
| Velocidade das faixas de fotos e vídeos | `js/app.js`, variável `SPEED` (px por segundo, igual para as duas faixas) |
| Duração da vinheta (2 s) | `css/style.css`, bloco `VINHETA` (`.intro` e `@keyframes introOut`) |

### Converter um vídeo novo (ffmpeg)

```
ffmpeg -i entrada.mp4 -t 12 -an -vf "scale=540:960" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart media/v1.mp4
ffmpeg -ss 1 -i media/v1.mp4 -frames:v 1 -vf scale=270:480 -q:v 4 media/v1.jpg
```

## Recursos da página

- Vinheta de abertura de 2 s e animação de entrada do hero
- Rolagem suave com revelação dos blocos conforme o scroll e movimento (parallax) nas fotos
- Contadores animados nas métricas e celular 3D com o print do Instagram
- Faixas automáticas de fotos e vídeos (mesma velocidade; arraste para mover; vídeos só carregam quando aparecem na tela)
- Menu em tela cheia com animação (fecha no X, no Esc ou ao escolher um item)
- Botão de WhatsApp com trava: só libera depois de nome e serviço escolhido; o formulário acompanha o teclado do celular
- E-mail com botão "Copiar e-mail"
- Respeita "reduzir movimento" do aparelho (sem vinheta e sem animações)

## Créditos e licenças

Lenis (MIT) · Bodoni Moda e Manrope (SIL Open Font License, via Fontsource) · Fotos e vídeos: © Eduarda Oliveira.
