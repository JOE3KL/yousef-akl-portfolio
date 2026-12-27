const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  projects.forEach(project => {
    project.hidden = category !== 'all' && project.dataset.category !== category;
  });
}));
document.querySelectorAll('[data-jump]').forEach(card => card.addEventListener('click', () => {
  const category = card.dataset.jump;
  const button = document.querySelector(`.filter[data-filter="${category}"]`);
  if (button) button.click();
}));
document.getElementById('year').textContent = new Date().getFullYear();

