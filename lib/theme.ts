export const THEME_STORAGE_KEY = 'navigator_theme';

export function readLightModePreference(legacyStorageKey: string): boolean {
  const storedTheme =
    localStorage.getItem(THEME_STORAGE_KEY) ?? localStorage.getItem(legacyStorageKey);
  return storedTheme !== 'dark';
}
