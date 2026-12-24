// Conta cliques no WhatsApp (só página e destino; sem dados pessoais) no sistema da Studio Valp.
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
  if (!a || !navigator.sendBeacon) return;
  var dados = JSON.stringify({ pagina: location.pathname, destino: "whatsapp" });
  navigator.sendBeacon("https://sistema.studiovalp.com.br/api/v1/clique", new Blob([dados], { type: "text/plain" }));
});
