document.addEventListener('DOMContentLoaded',()=>{
  const year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();

  const toggle=document.querySelector('.nav-toggle');
  const menu=document.querySelector('.nav-list');
  if(toggle&&menu){
    toggle.addEventListener('click',()=>{
      const open=toggle.getAttribute('aria-expanded')==='true';
      toggle.setAttribute('aria-expanded',String(!open));
      toggle.setAttribute('aria-label',open?'Open navigation':'Close navigation');
      menu.classList.toggle('open',!open);
      document.body.classList.toggle('nav-open',!open);
    });
    menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
      menu.classList.remove('open');
      document.body.classList.remove('nav-open');
    }));
  }

  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
  },{threshold:.12}) : null;
  document.querySelectorAll('.reveal').forEach(element=>{if(observer)observer.observe(element);else element.classList.add('visible')});

  const form=document.getElementById('contact-form');
  const status=document.getElementById('form-status');
  if(form&&status){
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!form.checkValidity()){form.reportValidity();return}
      const data=new FormData(form);
      const subject=encodeURIComponent(`Website enquiry: ${data.get('interest')}`);
      const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nArea: ${data.get('interest')}\n\n${data.get('message')}`);
      status.textContent='Opening your email application…';
      window.location.href=`mailto:hello@echeloneconomics.com?subject=${subject}&body=${body}`;
    });
  }
});
