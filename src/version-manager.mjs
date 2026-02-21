/**
 * Fetches available versions of the package from npm registry.
 * Falls back to current version if registry is unreachable.
 */
export async function fetchVersions(packageName, currentVersion) {
  try {
    const registryUrl = `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
    const response = await fetch(registryUrl, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return [currentVersion];
    }

    const data = await response.json();
    const versions = Object.keys(data.versions || {});

    if (versions.length === 0) {
      return [currentVersion];
    }

    // Sort versions descending (newest first)
    return versions.sort(compareVersionsDesc);
  } catch {
    // Package not yet published, offline, or timeout
    return [currentVersion];
  }
}

/**
 * Compare semantic versions in descending order.
 */
function compareVersionsDesc(a, b) {
  const partsA = a.split('.').map(Number);
  const partsB = b.split('.').map(Number);

  for (let i = 0; i < 3; i++) {
    const diff = (partsB[i] || 0) - (partsA[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/**
 * Get the "dist-tags" to know which version is "latest".
 */
export async function getLatestTag(packageName) {
  try {
    const registryUrl = `https://registry.npmjs.org/${encodeURIComponent(packageName)}`;
    const response = await fetch(registryUrl, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data['dist-tags']?.latest || null;
  } catch {
    return null;
  }
}
