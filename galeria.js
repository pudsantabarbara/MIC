const dialog = document.querySelector('#obra');
const heading = document.querySelector('#obra-titulo');
const field = document.querySelector('#obra-area');
const mainImage = document.querySelector('#obra-foto');
const referenceImage = document.querySelector('#obra-ref');
const description = document.querySelector('#obra-texto');
const position = document.querySelector('#obra-posicao');
let currentIndex = 0;
let opener;

function openWork(index) {
  currentIndex = (index + obras.length) % obras.length;
  const work = obras[currentIndex];
  heading.textContent = work.name;
  field.textContent = work.field;
  mainImage.src = `assets/obra-${work.id}.webp`;
  mainImage.alt = `Releitura fotográfica em homenagem a ${work.name}`;
  referenceImage.src = `assets/referencia-${work.id}.webp`;
  referenceImage.alt = `Retrato de referência de ${work.name}`;
  description.replaceChildren(...work.description.map((line) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = line;
    return paragraph;
  }));
  position.textContent = `${currentIndex + 1} de ${obras.length}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  heading.focus();
}

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-work]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      openWork(Number(link.dataset.work) - 1);
    });
  });
  document.querySelector('#obra-fechar').addEventListener('click', () => dialog.close());
  document.querySelector('#obra-anterior').addEventListener('click', () => openWork(currentIndex - 1));
  document.querySelector('#obra-proxima').addEventListener('click', () => openWork(currentIndex + 1));
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') openWork(currentIndex - 1);
    if (event.key === 'ArrowRight') openWork(currentIndex + 1);
  });
}
