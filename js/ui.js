/* ===== UI (scroll-top) ===== */
(function(){
  document.addEventListener('DOMContentLoaded', () => {
    const toTop = document.getElementById('toTop');
    if (toTop){
      const onScroll = () => {
        toTop.classList.toggle('show', window.scrollY > 320);
      };
      window.addEventListener('scroll', onScroll, { passive:true });
      onScroll();
      toTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
    }
  });
})();
