async function loadComponent(elementId, filePath) {
  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`Failed to load ${filePath}`);
    }

    const html = await response.text();

    document.getElementById(elementId).innerHTML = html;
  } catch (error) {
    console.error(error);
  }
}

async function initializeDashboard() {
  await Promise.all([
    loadComponent("navbar-container", "Components/Navabar.html"),

    loadComponent("sidebar-container", "Components/Sidebar.html"),
  ]);

  initializeDropdown();

  setActiveSidebar();
}

// Dropdown functionality

function initializeDropdown() {
  const userInfo = document.getElementById("userInfo");

  const dropdownMenu = document.getElementById("dropdownMenu");

  if (!userInfo || !dropdownMenu) return;

  userInfo.addEventListener("click", function () {
    dropdownMenu.classList.toggle("active");
  });

  document.addEventListener("click", function (event) {
    if (
      !userInfo.contains(event.target) &&
      !dropdownMenu.contains(event.target)
    ) {
      dropdownMenu.classList.remove("active");
    }
  });
}

// Highlight active sidebar link

function setActiveSidebar() {
  const currentPage =
    window.location.pathname.split("/").pop().toLowerCase() || "index.html";

  const sidebarLinks = document.querySelectorAll(".sidebar a[data-page]");

  sidebarLinks.forEach(function (link) {
    const page = link.dataset.page.toLowerCase();

    if (page === currentPage) {
      link.classList.add("active");
    }
  });
}

// Start application

initializeDashboard();
