/* =============================================
   MENU.JS — Category tab filtering
   ============================================= */

const tabBtns    = document.querySelectorAll('.tab-btn');
const categories = document.querySelectorAll('.menu-category');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat;

    // Update active tab
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Show/hide categories
    categories.forEach(section => {
      if (cat === 'all' || section.dataset.cat === cat) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });

    // Scroll to first visible category (not "all")
    if (cat !== 'all') {
      const target = document.getElementById(cat);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});
