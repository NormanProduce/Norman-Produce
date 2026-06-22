/* auth.js — Seguridad cliente Norman 2.1
   Incluir antes de cualquier script que use fetch('/api/...') */
(function () {
  const TOKEN_KEY = 'np_auth_token';
  const USER_KEY  = 'np_auth_user';

  function getToken()       { return localStorage.getItem(TOKEN_KEY); }
  function getAuthUser()    { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } }
  function setAuth(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    sessionStorage.setItem('np_logged', '1');
    sessionStorage.setItem('np_current_user', JSON.stringify(user));
  }
  function clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem('np_logged');
    sessionStorage.removeItem('np_current_user');
  }

  // Interceptar fetch globalmente: agrega Authorization y maneja 401
  const _fetch = window.fetch.bind(window);
  window.fetch = async function (url, opts = {}) {
    const u = typeof url === 'string' ? url : (url.url || '');
    if (u.includes('/api/') && !u.includes('/api/login') && !u.includes('/api/health')) {
      const token = getToken();
      if (token) {
        opts = {
          ...opts,
          headers: { ...(opts.headers || {}), 'Authorization': 'Bearer ' + token }
        };
      }
    }
    const res = await _fetch(url, opts);
    if (res.status === 401 && u.includes('/api/') && !u.includes('/api/login')) {
      const onLoginPage = location.pathname.endsWith('index.html') || location.pathname === '/' || location.pathname === '';
      if (!onLoginPage) {
        clearAuth();
        location.href = 'index.html';
      }
    }
    return res;
  };

  // Guard: redirige a login si no hay token válido
  window.authGuard = function () {
    if (!getToken()) { location.href = 'index.html'; return false; }
    return true;
  };

  // Cerrar sesión
  window.npLogout = function () {
    const token = getToken();
    if (token) {
      _fetch('/api/audit/logout', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token } }).catch(() => {});
    }
    clearAuth();
    location.href = 'index.html';
  };

  // Exponer para index.html
  window._npSetAuth  = setAuth;
  window._npGetToken = getToken;
  window._npGetAuthUser = getAuthUser;
})();
