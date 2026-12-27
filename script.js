const q = s => document.querySelectorAll(s);
const wa = t => "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(t);
q("[data-nome]").forEach(e => e.textContent = SITE.nome);
const link = (sel, url) => url && q(sel).forEach(a => { a.href = url; a.target = "_blank"; a.rel = "noopener"; });
link("[data-wa]", SITE.whatsapp && wa("Olá! Vi seu site e gostaria de conversar."));
link("[data-insta]", SITE.instagram);
link("[data-email]", SITE.email && "mailto:" + SITE.email);
if (!SITE.email) q("[data-email]").forEach(e => e.remove());
link("[data-wa-en]", SITE.whatsapp && wa("Hello! I found your website and would like to talk."));
if (!SITE.presencial) q("[data-presencial]").forEach(e => e.remove());
if (SITE.cidade && SITE.presencial) q("[data-cidade-em]").forEach(e => e.textContent = " em " + SITE.cidade);
if (SITE.endereco) q("p[data-endereco]").forEach(e => e.textContent = SITE.endereco);
document.getElementById("ano").textContent = new Date().getFullYear();
const form = document.getElementById("form");
if (form) form.onsubmit = ev => {
  ev.preventDefault();
  if (!SITE.whatsapp) { document.getElementById("aviso").textContent = "O número de WhatsApp ainda não foi configurado."; return; }
  const v = id => document.getElementById(id).value;
  location.href = wa(`Olá! Meu nome é ${v("f-nome")}. Atendimento: ${v("f-mod")}. ${v("f-msg")}`);
};
