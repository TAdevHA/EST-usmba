
const formationCard = document.querySelector('#formation_DUT');
  const contItemdut = document.querySelector('.contitemdut');

const formationCart = document.querySelector('#formation_Bachlor');
  const contItem = document.querySelector('.contitem');

  const info_formationdut = () => {
    if (formationCard) {
      formationCard.style.display = 'block';
    }
  };

  const info_formationbach = () => {
    if (formationCart) {
      formationCart.style.display = 'block';
    }
  };


  const closeBtn = document.querySelector('.close');
function close() {
if (closeBtn) {
    closeBtn.onclick = () => {
      formationCard.style.display = "none"
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
  
const header = document.getElementById('header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 110) {
      header.classList.add('change-style-header');
      header.style.position = "fixed";
      header.style.top = "0";
      header.style.width = "100%";
      header.style.zIndex = "1000";
      header.style.backdropFilter = "blur(10px)";
    } else {
      header.classList.remove('change-style-header');
      header.style.position = "static";
    }
  });
}

});

