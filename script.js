// Small enhancement: mark the current navigation section while scrolling.
const links=[...document.querySelectorAll('nav a')];
const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      links.forEach(a=>a.style.color='');
      const active=links.find(a=>a.getAttribute('href')==='#'+e.target.id);
      if(active) active.style.color='#8b5cf6';
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>observer.observe(s));
