const UPDATE_MANIFEST_URL =
  "https://raw.githubusercontent.com/inszappltda-sketch/GEMINA/main/version.json";

/**
 * Consulta a versão publicada no GitHub.
 * O APK deve chamar esta função pela camada nativa/WebView.
 */
export async function checkForUpdate(currentVersionCode, options = {}) {
  const timeoutMs = options.timeoutMs ?? 10_000;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(UPDATE_MANIFEST_URL, {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Falha ao consultar atualização: HTTP ${response.status}`);
    }

    const manifest = await response.json();
    validateManifest(manifest);

    const installedCode = Number(currentVersionCode);
    const availableCode = Number(manifest.versionCode);

    return {
      updateAvailable: Number.isInteger(installedCode) && availableCode > installedCode,
      versionName: manifest.versionName,
      versionCode: availableCode,
      apkUrl: manifest.apkUrl,
      sha256: manifest.sha256 ?? null,
      mandatory: Boolean(manifest.mandatory),
      changelog: manifest.changelog ?? "",
    };
  } finally {
    clearTimeout(timeout);
  }
}

function validateManifest(manifest) {
  if (!manifest || typeof manifest !== "object") {
    throw new Error("Manifesto de atualização inválido");
  }

  if (typeof manifest.versionName !== "string" || !manifest.versionName.trim()) {
    throw new Error("Manifesto sem versionName válido");
  }

  if (!Number.isInteger(Number(manifest.versionCode))) {
    throw new Error("Manifesto sem versionCode válido");
  }

  if (typeof manifest.apkUrl !== "string" || !manifest.apkUrl.startsWith("https://")) {
    throw new Error("Manifesto sem URL HTTPS de APK");
  }
}

// Exemplo de uso:
// const result = await checkForUpdate(64);
// if (result.updateAvailable) {
//   console.log(`Atualização disponível: ${result.versionName}`, result.apkUrl);
// }
