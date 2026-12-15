window.__MAXAI_CONFIG__ = {
  "appBase": "/maxai/",
  "apiBase": "https://35bc59e6969189.app.lhr.life/maxai-backend",
  "wsBase": "",
  "authMode": "local",
  "rsaPublicKey": "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAsTnCGYgkMfkm0Up+2SxTUFPzAvzCy4JxePPtMzKjnOmDLzjT9eGTmgbopyPcaiHtl01TyVsCxjluaLthfPy+aRgSFc5WL8QLq/BIqlXoHYYFo7X9E//69aBcXPeHTPAdzwxFo+ep42Lgooab2yafL8TBXsFMvmIUNZ6ID9mKWnH95qkdPiWGnqd5q42fK1GqbLHRMG+Tpqof7pzkbU4sqp/6KeiqPJP/Sm7tyIWd3PqlxLDU2odXhzDPGEFjftAP5AG17QCznIGsifjl7AOtlAgB1KIi1YG3qEojte0Z0NRxmNrA5bMKClAXHe+wfj8V3vDLtlA3yc6xMDrfpAN8gwIDAQAB"
}
const mode = new URLSearchParams(location.search).get('backend');
if (mode === 'local' || mode === 'public') sessionStorage.setItem('maxai-pages-backend', mode);
if ((mode || sessionStorage.getItem('maxai-pages-backend')) === 'local') {
  window.__MAXAI_CONFIG__.apiBase = 'http://127.0.0.1:25186/maxai-backend';
}
