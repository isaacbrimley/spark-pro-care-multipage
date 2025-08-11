\
(function(){
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('show');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }
  // Prefill contact form from URL params
  const params = new URLSearchParams(location.search);
  const svc = params.get('service'); const price = params.get('price');
  const svcInput = document.getElementById('service'); const priceInput = document.getElementById('price');
  if(svc && svcInput){ svcInput.value = decodeURIComponent(svc); }
  if(price && priceInput){ priceInput.value = decodeURIComponent(price); }
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const el = document.querySelector(id);
      if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); if(nav){ nav.classList.remove('show'); } if(navToggle){ navToggle.setAttribute('aria-expanded', 'false'); } }
    });
  });
  // Basic form validation
  const form = document.getElementById('contactForm');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function setErr(input, msg){ if(!input) return; const small = input.parentElement.querySelector('.error'); if(small){ small.textContent = msg || ''; } input.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name'); const email = document.getElementById('email'); const message = document.getElementById('message');
      let ok = true;
      if(!name.value.trim()){ setErr(name, 'Required'); ok=false; } else setErr(name, '');
      if(!emailRe.test(email.value)){ setErr(email, 'Enter a valid email'); ok=false; } else setErr(email, '');
      if(!message.value.trim() || message.value.trim().length < 10){ setErr(message, 'Min 10 characters'); ok=false; } else setErr(message, '');
      if(ok){ alert('Thanks! We will wire this form to email next.'); form.reset(); }
    });
  }
  const y = document.getElementById('year'); if(y){ y.textContent = new Date().getFullYear(); }
})();