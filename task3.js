function showLinksInfo() {
  const links = document.querySelectorAll("a");
  const total = links.length;
  const first = links[0].href;
  const last = links[links.length - 1].href;

  alert(`Total de enlaces: ${total}\nPrimer enlace: ${first}\nÚltimo enlace: ${last}`);
}
