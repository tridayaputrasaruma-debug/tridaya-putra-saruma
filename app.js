(() => {
  let language = 'en';
  const langToggle = document.getElementById('langToggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const setLanguage = (next) => {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en][data-id]').forEach(el => {
      const value = el.getAttribute(`data-${next}`);
      if (value !== null) el.innerHTML = value;
    });
    langToggle.textContent = next === 'en' ? 'ID' : 'EN';
  };
  langToggle.addEventListener('click', () => setLanguage(language === 'en' ? 'id' : 'en'));
  menuToggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.textContent = opened ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
  }));
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category));
  }));
  document.querySelectorAll('.product-link').forEach(link => link.addEventListener('click', () => {
    const select = document.querySelector('select[name="product"]');
    const product = link.dataset.product;
    const option = [...select.options].find(o => o.text.toLowerCase().includes(product.toLowerCase().split(' ')[0]));
    if (option) select.value = option.value || option.text;
  }));
  document.getElementById('inquiryForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = [
      ['Name', form.get('name')], ['Company', form.get('company') || '-'], ['Email', form.get('email')],
      ['Country', form.get('country')], ['Product', form.get('product')], ['Estimated quantity', form.get('quantity') || '-'],
      ['Destination', form.get('destination') || '-'], ['Requirements', form.get('message')]
    ];
    const body = fields.map(([label, value]) => `${label}: ${value}`).join('\n\n');
    const subject = `Product Inquiry - ${form.get('product')} - ${form.get('company') || form.get('name')}`;
    document.getElementById('formStatus').textContent = language === 'en' ? 'Opening your email application…' : 'Membuka aplikasi email Anda…';
    window.location.href = `mailto:tridayaputrasaruma@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
