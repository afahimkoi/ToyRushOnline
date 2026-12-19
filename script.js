'use strict';

const money = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });
const storageKey = 'toyrush-bag-v1';
let bag = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    bag = Object.fromEntries(Object.entries(saved).filter(([, item]) =>
      item && typeof item.name === 'string' && Number.isFinite(item.price) &&
      item.price >= 0 && Number.isInteger(item.count) && item.count > 0));
  }
} catch {
  // Local file previews may restrict browser storage.
}

const bagDialog = document.querySelector('#bag-dialog');
const countLabel = document.querySelector('#bag-count');
const bagItems = document.querySelector('#bag-items');
const status = document.querySelector('#bag-status');
function renderBag() {
  const items = Object.entries(bag);
  bagItems.replaceChildren();
  countLabel.textContent = items.reduce((sum, [, item]) => sum + item.count, 0);
  let total = 0;
  for (const [id, item] of items) {
    total += item.price * item.count;
    const row = document.createElement('div');
    row.className = 'bag-row';
    const label = document.createElement('span');
    label.textContent = `${item.name} × ${item.count} · ${money.format(item.price * item.count)}`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'plain';
    remove.textContent = '−1';
    remove.setAttribute('aria-label', `Remove one ${item.name}`);
    remove.addEventListener('click', () => {
      item.count -= 1;
      if (!item.count) delete bag[id];
      saveBag();
      (bagItems.querySelector('button') || bagDialog.querySelector('button')).focus();
      status.textContent = `Removed one ${item.name}.`;
    });
    row.append(label, remove);
    bagItems.append(row);
  }
  if (!items.length) bagItems.textContent = 'Your bag is empty.';
  document.querySelector('#bag-total').textContent = `Subtotal ${money.format(total)} AUD`;
}
function saveBag() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(bag));
  } catch {
    // The current page can still update its bag.
  }
  renderBag();
}
renderBag();
document.querySelector('[data-bag]').addEventListener('click', () => bagDialog.showModal());
document.querySelectorAll('[data-add]').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const id = button.dataset.add;
    const name = card.querySelector('h3').textContent;
    const item = bag[id] ??= { name, price: Number(card.dataset.price), count: 0 };
    item.count += 1;
    saveBag();
    status.textContent = `${name} added. ${countLabel.textContent} items in bag.`;
    button.firstChild.textContent = 'Added ';
    clearTimeout(button.resetLabel);
    button.resetLabel = setTimeout(() => { button.firstChild.textContent = 'Add '; }, 850);
  });
});

const pause = document.querySelector('.pause');
if (pause) {
  pause.addEventListener('click', () => {
    const paused = document.querySelector('.brand-track').classList.toggle('paused');
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Resume brand animation' : 'Pause brand animation');
  });
}

const search = document.querySelector('#search');
if (search) {
  const category = document.querySelector('#category');
  const sort = document.querySelector('#sort');
  const grid = document.querySelector('#toy-grid');
  const cards = [...grid.children];
  const requestedCategory = new URLSearchParams(location.search).get('category');
  if ([...category.options].some(option => option.value === requestedCategory)) {
    category.value = requestedCategory;
  }
  function filterCatalog() {
    const query = search.value.trim().toLowerCase();
    const ordered = [...cards];
    if (sort.value) {
      const direction = sort.value === 'asc' ? 1 : -1;
      ordered.sort((a, b) => direction * (Number(a.dataset.price) - Number(b.dataset.price)));
      grid.append(...ordered);
    } else {
      grid.append(...ordered);
    }
    let visible = 0;
    for (const card of ordered) {
      card.hidden = Boolean((category.value && card.dataset.category !== category.value) ||
        !card.dataset.name.toLowerCase().includes(query));
      if (!card.hidden) visible += 1;
    }
    document.querySelector('#results').textContent = !visible
      ? 'No toys match. Try a different search or category.'
      : `${visible} ${visible === 1 ? 'toy' : 'toys'}`;
  }
  search.addEventListener('input', filterCatalog);
  category.addEventListener('change', filterCatalog);
  sort.addEventListener('change', filterCatalog);
  filterCatalog();
}

const photo = document.querySelector('#photo');
if (photo) {
  document.querySelectorAll('.gallery-tile').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumb = link.querySelector('img');
      const image = photo.querySelector('#photo-img');
      image.src = link.href;
      image.alt = thumb.alt;
      photo.querySelector('h2').textContent = link.nextElementSibling.textContent;
      photo.showModal();
    });
  });
}

const contact = document.querySelector('#contact-form');
if (contact) {
  const feedback = document.querySelector('#feedback');
  contact.addEventListener('invalid', event => {
    event.target.setAttribute('aria-invalid', 'true');
    feedback.classList.add('error');
    feedback.textContent = 'Check the highlighted fields and try again.';
  }, true);
  contact.addEventListener('input', event => {
    event.target.setCustomValidity('');
    event.target.removeAttribute('aria-invalid');
    feedback.textContent = '';
  });
  contact.addEventListener('submit', event => {
    event.preventDefault();
    const { name, message } = contact.elements;
    for (const [field, minimum] of [[name, 2], [message, 10]]) {
      if (field.value.trim().length < minimum) {
        field.setCustomValidity(`Enter at least ${minimum} characters of text.`);
        field.reportValidity();
        return;
      }
    }
    contact.reset();
    contact.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    feedback.classList.remove('error');
    feedback.textContent = 'Your enquiry passed validation. This prototype does not send messages.';
    feedback.focus();
  });
}
