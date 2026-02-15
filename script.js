// Enhanced navigation for right side of screen
const rightHoverArea = document.querySelector('.right-hover-area');
const menu = document.querySelector('.menu');
const menuItems = document.querySelectorAll('.menu ul li a');

let isMenuOpen = false;

// Show menu when hovering over right area
rightHoverArea.addEventListener('mouseenter', () => {
  menu.style.right = '0';
  isMenuOpen = true;
});

// Hide menu when leaving right area and not hovering over menu
rightHoverArea.addEventListener('mouseleave', () => {
  // Check if mouse is not over menu
  setTimeout(() => {
    if (!isMenuOpen) {
      menu.style.right = '-300px';
    }
  }, 100);
});

// Keep menu open when hovering over menu items
menu.addEventListener('mouseenter', () => {
  isMenuOpen = true;
});

menu.addEventListener('mouseleave', () => {
  isMenuOpen = false;
  menu.style.right = '-300px';
});

// Click functionality for better accessibility
rightHoverArea.addEventListener('click', () => {
  if (menu.style.right === '0px' || menu.style.right === '0') {
    menu.style.right = '-300px';
    isMenuOpen = false;
  } else {
    menu.style.right = '0';
    isMenuOpen = true;
  }
});

// Close menu when clicking on menu items (for mobile/tablet)
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    // Allow normal navigation to happen
    setTimeout(() => {
      menu.style.right = '-300px';
      isMenuOpen = false;
    }, 100);
  });
});

// Also hide menu when clicking outside
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !rightHoverArea.contains(e.target)) {
    menu.style.right = '-300px';
    isMenuOpen = false;
  }
});
