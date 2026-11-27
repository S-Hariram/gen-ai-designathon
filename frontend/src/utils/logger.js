/**
 * Frontend Shorthand Diagnostic Console Logger
 * Ultra-compact single-line console output. Avoids red console.error alerts during presentations.
 */

const isDev = import.meta.env.DEV || true;

export const logger = {
  api: (method, endpoint, status = '') => {
    if (!isDev) return;
    const time = new Date().toLocaleTimeString();
    console.log(
      `%c[${time}] %c[API] %c${method.toUpperCase()} ${endpoint} ${status ? `-> ${status}` : ''}`,
      'color: #8088A7;',
      'color: #14CBDE; font-weight: bold;',
      'color: #1D86FF;'
    );
  },

  info: (tag, message) => {
    if (!isDev) return;
    const time = new Date().toLocaleTimeString();
    console.log(
      `%c[${time}] %c[${tag}] %c${message}`,
      'color: #8088A7;',
      'color: #3C2CDA; font-weight: bold;',
      'color: #F8F8F9;'
    );
  },

  state: (action, detail = '') => {
    if (!isDev) return;
    const time = new Date().toLocaleTimeString();
    console.log(
      `%c[${time}] %c[STATE] %c${action} ${detail ? `(${detail})` : ''}`,
      'color: #8088A7;',
      'color: #EA9D00; font-weight: bold;',
      'color: #CBD0E5;'
    );
  },

  debug: (tag, message) => {
    if (!isDev) return;
    const time = new Date().toLocaleTimeString();
    console.log(
      `%c[${time}] %c[DEBUG:${tag}] %c${message}`,
      'color: #8088A7;',
      'color: #8088A7; font-weight: bold;',
      'color: #CBD0E5;'
    );
  },

  error: (tag, error) => {
    // Falls back cleanly to compact debug-level styling to avoid blaring red console errors on stage
    const time = new Date().toLocaleTimeString();
    console.log(
      `%c[${time}] %c[DIAG:${tag}] %c${error?.message || error}`,
      'color: #8088A7;',
      'color: #EA9D00; font-weight: bold;',
      'color: #FFC0CB;'
    );
  },
};
