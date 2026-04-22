/**
 * jonark — theme-toggle.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Minimal theme persistence layer. Place this as the FIRST script in <head>
 * (or inline it) to avoid any flash of wrong theme.
 *
 * Usage
 * ─────
 * 1. In <head>, before any other scripts:
 *      <script src="theme-toggle.js"></script>
 *
 * 2. Add a toggle button anywhere in the page:
 *      <button class="theme-toggle" aria-label="Toggle colour theme">
 *        <svg class="icon-moon" ...><!-- moon icon --></svg>
 *        <svg class="icon-sun"  ...><!-- sun icon  --></svg>
 *      </button>
 *
 * 3. That's it. The script handles everything else automatically.
 *
 * How it works
 * ────────────
 * • On first visit (no preference saved): the CSS media query
 *   `prefers-color-scheme` picks the right theme with zero JS — no flash.
 * • Once the user clicks the toggle, their choice is saved to localStorage
 *   and data-theme is set on <html>.
 * • On subsequent visits, the saved preference is restored in <head> before
 *   the browser paints, so again there is no flash.
 * • If localStorage is unavailable (e.g. private browsing on some browsers),
 *   the media-query fallback still works silently.
 *
 * Supported themes
 * ────────────────
 * • "light"  — explicit light override
 * • "dark"   — explicit dark override
 * • "system" — remove data-theme; defer to prefers-color-scheme
 *
 * To add a new theme (e.g. "sepia"):
 *   1. Define [data-theme="sepia"] in themes.css.
 *   2. Call window.jonarkTheme.set("sepia") anywhere.
 *   No changes to this file are required.
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'jonark-theme';
  var VALID_THEMES = ['light', 'dark', 'sepia', 'system'];

  /**
   * Reads the stored preference. Returns null if nothing is stored or
   * localStorage is unavailable.
   */
  function readStored() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return VALID_THEMES.indexOf(v) !== -1 ? v : null;
    } catch (_) {
      return null;
    }
  }

  /**
   * Writes a preference string to localStorage.
   */
  function writeStored(theme) {
    try {
      if (theme === 'system') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, theme);
      }
    } catch (_) { /* silently fail in restricted environments */ }
  }

  /**
   * Applies the theme by setting (or removing) data-theme on <html>.
   */
  function applyTheme(theme) {
    var root = document.documentElement;
    if (!theme || theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }

  /**
   * Returns the currently active resolved theme string ("light" or "dark"),
   * accounting for the system preference when theme === "system".
   */
  function resolvedTheme() {
    var stored = readStored();
    if (stored && stored !== 'system') return stored;
    // Fall back to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  /**
   * Public API — accessible as window.jonarkTheme
   *
   * .get()         → returns current stored preference (or "system")
   * .set(theme)    → applies and persists a new theme
   * .toggle()      → cycles between "light" and "dark" (ignores sepia)
   * .resolved()    → the actual rendered theme ("light" or "dark")
   */
  window.jonarkTheme = {
    get: function () {
      return readStored() || 'system';
    },
    set: function (theme) {
      if (VALID_THEMES.indexOf(theme) === -1) {
        console.warn('[jonark-theme] Unknown theme: "' + theme + '"');
        return;
      }
      writeStored(theme);
      applyTheme(theme);
      dispatchEvent(theme);
    },
    toggle: function () {
      var current = resolvedTheme();
      var next = current === 'dark' ? 'light' : 'dark';
      this.set(next);
    },
    resolved: resolvedTheme
  };

  /**
   * Fires a custom event so other components can react to theme changes
   * without polling or tight coupling to this module.
   *
   * Listen: document.addEventListener('jonark:themechange', (e) => {
   *   console.log(e.detail.theme); // "light" | "dark" | "sepia" | "system"
   * });
   */
  function dispatchEvent(theme) {
    try {
      document.dispatchEvent(new CustomEvent('jonark:themechange', {
        detail: { theme: theme, resolved: resolvedTheme() },
        bubbles: false
      }));
    } catch (_) { /* IE11 fallback handled by absence of CustomEvent */ }
  }

  /**
   * Restore saved preference immediately (this runs in <head> before paint).
   */
  var stored = readStored();
  if (stored) {
    applyTheme(stored);
  }

  /**
   * Wire up all .theme-toggle buttons once the DOM is ready.
   * Uses event delegation so buttons added after DOMContentLoaded also work.
   */
  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.theme-toggle');
      if (!btn) return;
      window.jonarkTheme.toggle();
    });
  });

}());
