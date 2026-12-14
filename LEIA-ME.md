# Appolo Propostas 3D — compilação no GitHub

Este repositório gera, automaticamente, o **APK do Android** e o **instalador e o executável portátil do Windows** a partir do arquivo único do aplicativo (`src/index.html`).

## Passo a passo (primeira vez)

1. **Crie um repositório privado** no GitHub e envie todo o conteúdo desta pasta (botão *Add file → Upload files* ou `git push`). Mantenha o repositório privado.
2. **Gere a chave do Android (uma única vez):** aba **Actions → Gerar chave do Android → Run workflow**. Ao terminar, baixe o artefato `chave-android-GUARDE-COM-SEGURANCA`, que traz dois arquivos de texto.
3. **Cadastre os Secrets:** *Settings → Secrets and variables → Actions → New repository secret*:
   - `ANDROID_KEYSTORE_BASE64` → conteúdo do arquivo `ANEXAR_NO_SECRET_ANDROID_KEYSTORE_BASE64.txt`
   - `ANDROID_KEYSTORE_PASSWORD` → conteúdo do arquivo `ANEXAR_NO_SECRET_ANDROID_KEYSTORE_PASSWORD.txt`
4. **Guarde a chave num lugar seguro** (gerenciador de senhas, por exemplo) e depois apague o artefato. Quem perder a chave não consegue mais atualizar o app por cima do instalado.
5. **Compile:** aba **Actions → Compilar Appolo (Android + Windows) → Run workflow**. Em cerca de 10 a 15 minutos, os arquivos aparecem em *Artifacts*:
   - `Appolo-Android-APK` → `Appolo-Propostas-3D-<versão>.apk`
   - `Appolo-Windows` → instalador (`...-win-x64.exe` com assistente) e versão portátil.

## Publicar como release (opcional)

Crie uma tag com `v` na frente (ex.: `v3.12.0`). O GitHub compila e anexa o APK e os executáveis na página de **Releases**.

## Atualizar o aplicativo

Substitua `src/index.html` pela nova versão do Appolo e rode a compilação. O número da versão é lido do próprio arquivo.

## Instalação

- **Android:** copie o APK para o celular e abra. Libere *Instalar apps desconhecidos* para o app usado (Arquivos, Chrome etc.). Backup e PDF abrem a janela de compartilhar do Android: escolha *Salvar em Arquivos*, WhatsApp ou e-mail.
- **Windows:** o executável não é assinado digitalmente. O SmartScreen pode avisar “O Windows protegeu seu computador”: clique em *Mais informações → Executar assim mesmo*.

## Pontos de atenção

- Os dados ficam **no aparelho/computador onde o app roda** (cada instalação tem seu próprio banco). Para levar propostas de um lugar para outro, use Configurações → Dados → Exportar backup e importe no outro.
- Mesmo APK/instalador = mesmos dados ao atualizar. Se desinstalar o app, os dados locais são apagados: exporte o backup antes.
- O app não usa internet (só abre links de WhatsApp e ANEEL no navegador).
- Estrutura: `src/index.html` (app) · `electron/main.js` (janela do Windows) · `capacitor.config.json` (Android) · `.github/workflows/` (receitas de compilação) · `assets/` e `build/` (ícones).
- Rodar o Windows localmente (opcional, exige Node 20): `npm ci && npm run electron`.
