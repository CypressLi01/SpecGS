const $ = (sel, parent = document) => parent.querySelector(sel);
const among = (btn) => {
  for (const el of btn.parentNode.querySelectorAll('button')) el.setAttribute('aria-pressed', String(btn === el));
};
const viewer = $('.viewer'), pair = $('.pair'), range = $('.pair input');
const lightbox = $('#lightbox'), canvas = $('.canvas'), compare = $('#comparison');
function slide() {
  viewer.style.setProperty('--cut', range.value + '%');
  range.setAttribute('aria-valuetext', range.value + '% 3DGS, ' + (100 - range.value) + '% SpecGS');
  $('.left').hidden = range.value < 15;
  $('.right').hidden = range.value > 85;
}
range.addEventListener('input', slide);
slide();
let chosen = $('[data-image][aria-pressed="true"]').dataset.image;
for (const btn of document.querySelectorAll('[data-image]')) {
  btn.onclick = async () => {
    const id = chosen = btn.dataset.image;
    const urls = ['3dgs', 'specgs'].map(model => 'assets/' + id + '-' + model + '.jpg');
    await Promise.all(urls.map(src => {const image = new Image(); image.src = src; return image.decode()}));
    if (chosen !== id) return;
    among(btn);
    $('.other').src = urls[0];
    $('.ours').src = urls[1];
    $('.ours').alt = btn.textContent + ' rendered by SpecGS';
    $('.other').alt = btn.textContent + ' rendered by 3DGS';
    viewer.style.setProperty('--ratio', id === 'downtown' ? '1600 / 1066' : '4 / 3');
    range.value = 50;
    slide();
  };
}
for (const btn of document.querySelectorAll('.tabs button')) {
  btn.onclick = () => {
    among(btn);
    $('.tablebox').dataset.scene = btn.dataset.scene;
  };
}
let opener;
function openFigure(button, node) {
  opener = button;
  canvas.replaceChildren(node);
  lightbox.showModal();
  lightbox.scrollTo(0,0);
}
$('.enlarge').onclick = e => {
  compare.style.minHeight = compare.offsetHeight + 'px';
  openFigure(e.currentTarget,viewer);
};
for (const link of document.querySelectorAll('figure a')) {
  link.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !lightbox.showModal) return;
    e.preventDefault();
    const large = $('img',link).cloneNode();
    large.removeAttribute('loading');
    large.removeAttribute('width');
    large.removeAttribute('height');
    large.onclick = () => large.classList.toggle('zoom');
    openFigure(link,large);
  };
}
$('.close').onclick = () => lightbox.close();
lightbox.onclick = e => {if (e.target === lightbox) lightbox.close()};
lightbox.onclose = () => {
  if (viewer.parentNode === canvas) compare.prepend(viewer);
  compare.style.minHeight = '';
  canvas.replaceChildren();
  if(opener) opener.focus({preventScroll:true});
};
