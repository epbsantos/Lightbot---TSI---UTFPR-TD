# Lightbot - TSI - UTFPR-TD

Lightbot is an educational puzzle game about programming and logical thinking.

The player controls a small robot and must guide it to light up all blue tiles in each level.  
Instead of moving the robot directly, you build a **program** from simple instructions  
(move, turn, jump, light up, repeat, etc.). This makes Lightbot well-suited for
introductory courses on algorithms, control flow, and problem decomposition.

---

## Old games
- [Lightbot 1](http://maverick.td.utfpr.edu.br/tsi/old/lb/)
- [Lightbot 2](https://armorgames.com/play/6061/light-bot-20)


---

## idéias para o trabalho
- Novos comandos
- Novas fases (grupos de fases)
- Documentação do código (para turmas futuras)
- Melhorar os temas -> Atribuído ao dev Felipe Garcia - Feito✅
- Novos personages -> Skins de cor do LightBot (Luiz Gustavo) - Feito✅
- Novas sons
- Guia rápido no README (Priscila Yukie) - Feito✅

---

## Skins do LightBot

Na tela inicial, ao lado do idioma e do tema, existe um seletor de **skin do robô**.
A skin muda apenas a cor do LightBot e é lembrada no navegador (`localStorage`).

Skins disponíveis: `classic` (padrão), `ocean`, `forest`, `violet`, `rose`, `golden`, `shadow`, `og` (*OG skin*) e `original`.

Como funciona e como adicionar uma nova skin:

1. As skins ficam em `src/lightbot/lightbot.theme.botskin.js`, no objeto `BOT_SKINS`.
   Cada skin tem um `label`, um `filter` (filtro de canvas do CSS, como `hue-rotate(150deg)`) e, opcionalmente, um `sprite` (caminho de um spritesheet alternativo em `public/img/skins/`).
2. O desenho do robô (`src/lightbot/lightbot.view.canvas.bot.js`) troca o spritesheet quando necessário, aplica o filtro da skin atual ao sprite e depois restaura o filtro anterior.
3. Adicione também uma `<option>` com o mesmo `value` e `label` no `<select id="skinSelect">` do
   `index.html`. O teste `tests/botskin.test.mjs` falha se o seletor e o módulo ficarem diferentes.

---

## Play online

You can play Lightbot directly in your browser:

- https://lightbot.lu

No installation or account is required for the online version.

---

## Downloading and running Lightbot locally

1. Download the latest release from the Releases page.
2. Unpack the archive.
3. Open `index.html` in your browser (no server required).

---

## Localization

The release build is static, so you cannot add a new localization by editing files after download.
New languages must be added in the source and released as part of the project.

Translations live in:

```text
src/locales/translations.en.js
src/locales/translations.de.js
src/locales/translations.fr.js
```

### Best practice for contributing a new language

1. Copy an existing file (for example `translations.en.js`) to a new file like `translations.it.js`.
2. Translate only the **values** (right-hand side). Keep all keys exactly the same.
3. Add the new language to the i18n resources in `src/lightbot/lightbot.view.canvas.ui.translate.js`.
4. Add the language option to the language selector in `index.html`.
5. Open a Pull Request with the new file.

Only Pull Requests are accepted for new translations.

---

## Building from source

If you prefer to build the game yourself (or modify the code):

1. **Clone the repository**

   ```bash
   git clone https://github.com/haan/Lightbot.git
   cd Lightbot
   ```

2. **Install dependencies**

   Install [Node.js](https://nodejs.org/) 26.12.1 or a newer 26.x release
   and npm 11.19.0. The version in `.nvmrc` is also used by CI and release builds.
   With nvm-windows, run `nvm install 26.12.1` and `nvm use 26.12.1`;
   with nvm on macOS/Linux, run `nvm install` and `nvm use`.
   Check `node --version`, then run:

   ```bash
   npm ci
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

4. **Build the game**

   ```bash
   npm run build
   ```

   This outputs a production build to `dist/`.

5. **Run locally**

   Open `dist/index.html` in your browser.

6. **Run the tests**

   ```bash
   npm test
   ```

   Runs the suite in `tests/` with the built-in Node.js test runner.
   Use `npm run lint` to check the code style.

---

## Using Lightbot in teaching

Lightbot was designed with teaching in mind. Typical use cases include:

- Introducing **basic programming concepts** (sequencing, loops, conditionals)
- Practicing **algorithmic thinking** and planning
- Comparing different solutions for **efficiency** (shorter programs vs. more steps)

Teachers are free to:

- Run the online version in class
- Provide a local copy built from the Releases page
- Fork the repository and customize levels and interface to their needs

---

## Credits

- Development: Laurent Haan  
- Interface: Zenobia Homan  
- Robot artwork: surt  
- Music: hektikmusic  
- Original Lightbot concept: https://lightbot.com/

---

## Guia rápido para novas turmas

### Estrutura do projeto

- `src/`: código-fonte do jogo (lógica, telas, temas, traduções)
- `src/locales/`: arquivos de tradução (`translations.en.js`, `translations.de.js`, `translations.fr.js` etc.)
- `src/lightbot/`: módulos do jogo, como o tema e as skins do robô
- `public/`: imagens, sprites e outros arquivos estáticos
- `tests/`: testes automáticos, executados com `npm test`
- `index.html`: página principal, com as telas e os seletores de idioma, tema e skin

### Como rodar no Windows

1. Instale o nvm-windows e rode `nvm install 26.12.1` e `nvm use 26.12.1`
2. Rode `npm ci` para instalar as dependências
3. Rode `npm run dev` e abra o endereço mostrado no terminal
4. Rode `npm test` antes de enviar qualquer alteração
5. Rode `npm run lint` para conferir o estilo do código

### Como enviar uma contribuição

1. Crie uma branch: `git checkout -b feat/nome-da-alteracao`
2. Faça o commit: `git commit -m "docs: descreve a alteração"`
3. Envie com `git push origin feat/nome-da-alteracao`
4. Abra um Pull Request no GitHub descrevendo o que mudou

### Dicas

- Combine com o grupo quem fará cada item da lista de ideias, para evitar trabalho duplicado
- Ao adicionar uma skin, o seletor no `index.html` e o objeto `BOT_SKINS` precisam ter os mesmos valores

---

## License

This project is released under the **MIT License**.  
See the [`LICENSE`](LICENSE) file for the full license text.
