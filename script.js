// Smooth anchors (for local anchors)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.startsWith('#')){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target){
          const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
          window.scrollTo({top, behavior:'smooth'});
        }
      }
    });
  });
});

// Accordion init (used on index)
function initAccordion(){
  document.querySelectorAll('.accordion-header').forEach(h=>{
    h.addEventListener('click', ()=>{
      const item = h.parentElement;
      const open = document.querySelector('.accordion-item.open');
      if(open && open !== item){ open.classList.remove('open'); open.querySelector('.accordion-header').classList.remove('active'); open.querySelector('.accordion-content').style.maxHeight = 0; }
      item.classList.toggle('open'); h.classList.toggle('active');
      const body = item.querySelector('.accordion-content');
      if(item.classList.contains('open')) body.style.maxHeight = body.scrollHeight + 'px'; else body.style.maxHeight = 0;
    });
  });
}
