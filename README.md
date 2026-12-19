# IA GEMENA — atualizações fora da Google Play

Este repositório contém o manifesto público de atualização do IA GEMENA.

## Arquivos

- `version.json`: versão atualmente publicada e endereço do APK.
- `update-checker.js`: script-base para consultar o manifesto e detectar uma versão mais recente.

## Fluxo

1. Publique o APK assinado em uma GitHub Release.
2. Use o nome do arquivo `IA-GEMENA.apk` para que o link `releases/latest/download/IA-GEMENA.apk` continue funcionando.
3. Atualize `versionName`, `versionCode`, `sha256` e `changelog` no `version.json`.
4. O aplicativo consulta o manifesto por HTTPS.
5. Se o `versionCode` remoto for maior, o aplicativo mostra o aviso e inicia o download quando o usuário tocar em **Atualizar**.

A chave privada `.p12`, senhas, certificados privados e arquivos de projeto não devem ser enviados para este repositório.

## Segurança

Cada nova versão deve:

- usar o mesmo identificador do pacote;
- ter `versionCode` maior;
- ser assinada com a mesma chave do APK instalado;
- ter o SHA-256 atualizado no manifesto;
- ser distribuída somente por HTTPS.
