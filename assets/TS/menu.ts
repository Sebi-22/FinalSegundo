interface Pagina {
  nombre: string;
  enlace: string;
}

const paginas: Pagina[] = [
  { nombre: "Galería", enlace: "/" },
  { nombre: "Laboratorio", enlace: "/laboratorio.html" },
  { nombre: "Administración", enlace: "/admin.html" },
];

export function crearMenu(enlaceActual: string): void {
  const menu = document.querySelector<HTMLElement>("#menu");
  if (!menu) return;

  for (const pagina of paginas) {
    const enlace = document.createElement("a");
    enlace.href = pagina.enlace;
    enlace.textContent = pagina.nombre;
    if (pagina.enlace === enlaceActual) {
      enlace.classList.add("activo");
    }
    menu.appendChild(enlace);
  }
}