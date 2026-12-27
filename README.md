# Pique

App de treino: alongamento por parte do corpo, ABS, academia e corrida, com a execução em 3D.

- Site estático, sem build. O `index.html` está na raiz.
- `moves.js`: exercícios e movimentos em 3D
- `data.js`: treinos, partes do corpo, planos e planilha de corrida
- `app.js`: telas, cronômetro e dados do usuário
- `rig.js`, `stage.js`, `body.json`: corpo, câmera e luz do 3D
- `style.css`: visual
- `tools/`: scripts que geram o corpo e as miniaturas (não vão pro ar)

- `sw.js`, `pwa.js`, `pwa.css`, `manifest.webmanifest`, `splash/`: app na tela inicial e uso sem internet
- `lib/`: Three.js e fontes, servidos daqui

Antes de cada envio: `python3 tools/pwa-build.py` (gera a versão do `sw.js`).

Os treinos ficam salvos no aparelho (localStorage). Ainda não há login nem banco.

Corpo 3D baseado no MakeHuman (CC0). 3D com Three.js.
