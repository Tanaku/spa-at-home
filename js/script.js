document.querySelectorAll('header nav ul li a').forEach(link => {
    link.addEventListener('click', function() {
        // Remove active class from all nav items
        document.querySelectorAll('header nav ul li').forEach(li => li.classList.remove('active'));
        // Add active class to the clicked item's parent li
        this.parentElement.classList.add('active');
    });
});

const content = document.querySelector('.page-content');

window.addEventListener('scroll', () => {
  const x = window.scrollX * 0.03;
  const y = window.scrollY * 0.03;
  content.style.transform = `translate(${x}px, ${y}px)`;
});
