let menuToggle = document.querySelector('.menu-toggle');
let sidebar = document.querySelector('.sidebar');
let menutoggleImage = menuToggle.querySelector('img');
let dropdowns = document.querySelectorAll('.dropdown');

menuToggle.addEventListener('click', function() {
    menutoggleImage.src = menutoggleImage.src.includes('icon-menu.svg') ? 'images/icon-close-menu.svg' : 'images/icon-menu.svg';
    sidebar.style.display = sidebar.style.display === 'flex' ? 'none' : 'flex';
});
dropdowns.forEach(function(dropdown) {
    let dropdownmenu = dropdown.querySelector('.dropdown-menu');
    let dropdownLink = dropdown.querySelector('a');
    
    dropdownLink.addEventListener('click', function(e) {
        e.preventDefault();
        dropdownmenu.style.display = dropdownmenu.style.display === 'block' ? 'none' : 'block';
    });
});

console.log('Dropdowns initialized:', dropdowns.length);