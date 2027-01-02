(() => {
  if (!document.getElementById('macDesktop') || !document.getElementById('macDock')) return;
  document.documentElement.dataset.js = '1';
  const __deskEl = document.getElementById('macDesktop');
  const __CFG = __deskEl?.dataset.dockConfig ? JSON.parse(__deskEl.dataset.dockConfig) : {};
  const __URLS = __CFG.urls || {};
  const __DOCS = (__URLS.docs || '').replace(/\/$/, '');

  const ICONS = {"droplet":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.9c2.9 2.7 6.62 6.4 6.62 10.6a6.62 6.62 0 0 1-13.24 0C5.38 10.3 9.1 6.6 12 3.9Z\" stroke-linejoin=\"miter\"/></svg>","zap":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.37 3.76A0.8 0.8 0 0 0 11.9 3.25L6.41 11.64A1.2 1.2 0 0 0 7.42 13.5L10.59 13.5A0.6 0.6 0 0 1 11.19 14.2L10.4 19L16.81 12.44A1.2 1.2 0 0 0 15.95 10.4L13.36 10.4A0.6 0.6 0 0 1 12.77 9.74Z\" stroke-linejoin=\"miter\"/></svg>","pause":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6.7 4.38h1.6a1.5 1.5 0 0 1 1.5 1.5v13.74h-3.1a1.5 1.5 0 0 1-1.5-1.5v-12.24a1.5 1.5 0 0 1 1.5-1.5Z\" stroke-linejoin=\"miter\"/><path d=\"M15.7 4.38h1.6a1.5 1.5 0 0 1 1.5 1.5v13.74h-3.1a1.5 1.5 0 0 1-1.5-1.5v-12.24a1.5 1.5 0 0 1 1.5-1.5Z\" stroke-linejoin=\"miter\"/></svg>","play":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6.3 6.56A1.8 1.8 0 0 1 9.02 5.01L18.19 10.45A1.8 1.8 0 0 1 18.19 13.55L9.02 18.99A1.8 1.8 0 0 1 6.3 17.44Z\"/></svg>","code":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.75 5.38l-3.5 13.24\"/><path d=\"M7.25 8l-4 4 4 4\" stroke-linejoin=\"miter\"/><path d=\"M16.75 8l4 4-4 4\" stroke-linejoin=\"miter\"/></svg>","terminal":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h12.24a3 3 0 0 1 3 3v10.24h-15.24a3 3 0 0 1-3-3v-7.24a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/><path d=\"M7 9.2l2.8 2.8L7 14.8\" stroke-linejoin=\"miter\"/><path d=\"M13 14.8h4\"/></svg>","palette":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.88a8.12 8.12 0 1 0 0 16.24c1.3 0 2-.9 2-1.9 0-1.5-.9-1.9-.9-3 0-1.1.9-1.9 2-1.9H17c1.9 0 3.12-1.3 3.12-3.1C20.12 6.7 16.5 3.88 12 3.88Z\"/><circle cx=\"12\" cy=\"7.8\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.1\" cy=\"10.4\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.7\" cy=\"14.7\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/></svg>","sparkles":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.98 6.42c.7 4 2.6 5.9 6.6 6.6-4 .7-5.9 2.6-6.6 6.6-.7-4-2.6-5.9-6.6-6.6 4-.7 5.9-2.6 6.6-6.6Z\"/><path d=\"M17.4 4.38v4.4M15.2 6.58h4.4\"/></svg>","search":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.13 3.88a6.25 6.25 0 1 0 0 12.5h6.25v-6.25a6.25 6.25 0 0 0-6.25-6.25Z\" stroke-linejoin=\"miter\"/><path d=\"M16.38 16.38l3.74 3.74\"/></svg>","sun":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3.3\"/><path d=\"M18.85 12L20.12 12M16.84 16.84L17.74 17.74M12 18.85L12 20.12M7.16 16.84L6.26 17.74M5.15 12L3.88 12M7.16 7.16L6.26 6.26M12 5.15L12 3.88M16.84 7.16L17.74 6.26\"/></svg>","moon":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19.8 14.25A8.12 8.12 0 1 1 9.75 4.2a7.4 7.4 0 0 0 10.05 10.05Z\"/></svg>","monitor":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h12.24a3 3 0 0 1 3 3v6.72h-15.24a3 3 0 0 1-3-3v-3.72a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/><path d=\"M12 15.1v3.5M8 18.62h8\"/></svg>","layers":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.6 7.63l6.5-3.36a2 2 0 0 1 1.8 0l6.5 3.36q.72.37 0 .74L12 12.2 4.6 8.37q-.72-.37 0-.74Z\" stroke-linejoin=\"miter\"/><path d=\"M4.3 12.22 12 16.2l7.7-3.98\" stroke-linejoin=\"miter\"/><path d=\"M4.3 16.22 12 20.2l7.7-3.98\" stroke-linejoin=\"miter\"/></svg>","compass":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.88a8.12 8.12 0 1 0 0 16.24h8.12v-8.12a8.12 8.12 0 0 0-8.12-8.12Z\" stroke-linejoin=\"miter\"/><path d=\"M15 9l-1.7 4.3L9 15l1.7-4.3Z\" fill=\"currentColor\"/></svg>","heart":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19.6 5.15 12.75A4.84 4.84 0 0 1 12 5.9a4.84 4.84 0 0 1 6.85 6.85Z\" stroke-linejoin=\"miter\"/></svg>","star":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.85 5.27A1.3 1.3 0 0 1 13.15 5.27L14.76 8.31A0.8 0.8 0 0 0 15.33 8.72L18.71 9.31A1.3 1.3 0 0 1 19.42 11.5L17 13.99A0.8 0.8 0 0 0 16.78 14.6L17.11 19.74L12.33 17.83A0.8 0.8 0 0 0 11.68 17.86L8.56 19.38A1.3 1.3 0 0 1 6.7 18.03L7.19 14.63A0.8 0.8 0 0 0 6.97 13.96L4.58 11.5A1.3 1.3 0 0 1 5.29 9.31L8.67 8.72A0.8 0.8 0 0 0 9.24 8.31Z\" stroke-linejoin=\"miter\"/></svg>","flame":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12.6 2.88c.5 3.4 6.02 5.6 6.02 11.6a6.62 6.62 0 0 1-13.24 0c0-2.6 1.1-4.4 2.4-5.8.3 1.5 1 2.4 2 2.9-.2-3.6.6-6.6 2.82-8.7Z\"/></svg>","cloud":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.2 18.62a4.32 4.32 0 0 1-.8-8.56A6.1 6.1 0 0 1 17.9 9a4.9 4.9 0 0 1 3.22 4.6v5.02Z\" stroke-linejoin=\"miter\"/></svg>","shield":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.21 3.05a2 2 0 0 1 1.58 0l4.61 1.98a2 2 0 0 1 1.22 1.84v4.6c0 4.2-2.5 7.1-6.62 9.23-4.12-2.13-6.62-5.03-6.62-9.23v-4.6a2 2 0 0 1 1.22-1.84Z\" stroke-linejoin=\"miter\"/></svg>","bell":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.88a5 5 0 0 0-5 5v2.9c0 1.3-.35 2.3-1 3.2-.45.6-.62 1-.62 1.52A1.5 1.5 0 0 0 6.88 17h11.4c-.9-1.9-1.28-3.7-1.28-6.22v-2.9a5 5 0 0 0-5-5Z\" stroke-linejoin=\"miter\"/><path d=\"M10.25 20.5c.5.42 1.1.62 1.75.62s1.25-.2 1.75-.62\"/></svg>","sliders":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 4.88a2.62 2.62 0 1 0 0 5.24h2.62v-2.62a2.62 2.62 0 0 0-2.62-2.62Z\" stroke-linejoin=\"miter\"/><path d=\"M9 13.88a2.62 2.62 0 1 0 0 5.24h2.62v-2.62a2.62 2.62 0 0 0-2.62-2.62Z\" stroke-linejoin=\"miter\"/><path d=\"M4.38 7.5H12.38\"/><path d=\"M17.62 7.5H19.62\"/><path d=\"M4.38 16.5H6.38\"/><path d=\"M11.62 16.5H19.62\"/></svg>","globe":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8.12\"/><path d=\"M3.88 12h16.24M12 3.88a10.96 10.96 0 0 1 0 16.24 10.96 10.96 0 0 1 0-16.24Z\"/></svg>","box":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 9.6 6.5 5.6a2.4 2.4 0 0 1 2.1-1.22h6.8a2.4 2.4 0 0 1 2.1 1.22l2.12 4v10.02H7.38a3 3 0 0 1-3-3Z\" stroke-linejoin=\"miter\"/><path d=\"M4.38 9.6h15.24M12 4.38V9.6M10 13.6h4\"/></svg>","check":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.75 12.75l4.5 4.5 10-10\" stroke-linejoin=\"miter\"/></svg>","copy":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.88 8.88h6.74a2 2 0 0 1 2 2v8.74h-8.74a2 2 0 0 1-2-2v-6.74a2 2 0 0 1 2-2Z\" stroke-linejoin=\"miter\"/><path d=\"M14.62 4.38H6.38a2 2 0 0 0-2 2v8.24\"/></svg>","coffee":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 10.4A1 1 0 0 1 5.38 9.4L14.58 9.4A1 1 0 0 1 15.58 10.4L15.58 19.62L8.38 19.62A4 4 0 0 1 4.38 15.62Z\" stroke-linejoin=\"miter\"/><path d=\"M15.58 11.2h1a3 3 0 0 1 0 6h-1M8 5.8V4.38M12 5.8V4.38\"/></svg>","rocket":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.1c2.75 2.2 4.1 5 4.1 8.4v5.1H7.9v-5.1c0-3.4 1.35-6.2 4.1-8.4Z\" stroke-linejoin=\"miter\"/><path d=\"M7.9 12.4l-1.9 1.9a2 2 0 0 0-.62 1.45V18.4l2.52-1.8Z\" fill=\"currentColor\"/><path d=\"M16.1 12.4l1.9 1.9a2 2 0 0 1 .62 1.45V18.4l-2.52-1.8Z\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"10.4\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 20.15v.97\"/></svg>","lock":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.38 10.5h7.24a3 3 0 0 1 3 3v7.62H8.38a3 3 0 0 1-3-3V13.5a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/><path d=\"M8.25 10.5V6.63a3.75 3.75 0 0 1 7.5 0v3.87\"/><path d=\"M12 14.9v1.85\"/></svg>","cpu":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.9 6.9h6.2a2 2 0 0 1 2 2v8.2h-8.2a2 2 0 0 1-2-2v-6.2a2 2 0 0 1 2-2Z\" stroke-linejoin=\"miter\"/><path d=\"M10 6.9V4.38M10 19.62V17.1M6.9 10H4.38M19.62 10H17.1M14 6.9V4.38M14 19.62V17.1M6.9 14H4.38M19.62 14H17.1\"/><circle cx=\"12\" cy=\"12\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/></svg>","close":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>","minus":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 12h15.24\"/></svg>","expand":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 5l-5.2 5.2M5 19l5.2-5.2\"/><path d=\"M14 4.38h5.62V10\" stroke-linejoin=\"miter\"/><path d=\"M10 19.62H4.38V14\" stroke-linejoin=\"miter\"/></svg>","collapse":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.2 9.8l5.42-5.42M9.8 14.2l-5.42 5.42\"/><path d=\"M13.7 4.7v5.6h5.6\" stroke-linejoin=\"miter\"/><path d=\"M10.3 19.3v-5.6H4.7\" stroke-linejoin=\"miter\"/></svg>","download":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 4.38v11\"/><path d=\"M7.5 11l4.5 4.5 4.5-4.5\" stroke-linejoin=\"miter\"/><path d=\"M4.38 15.5v1.12a3 3 0 0 0 3 3h12.24V15.5\" stroke-linejoin=\"miter\"/></svg>","external-link":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 5l-7 7\"/><path d=\"M10.6 5.5H7.38a3 3 0 0 0-3 3v8.12a3 3 0 0 0 3 3H18.5V13.5\" stroke-linejoin=\"miter\"/><path d=\"M14.25 4.38h5.37v5.37\" stroke-linejoin=\"miter\"/></svg>","trash":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.38 6.5h13.24\"/><path d=\"M9 6.5V5.38a2.5 2.5 0 0 1 2.5-2.5h1a2.5 2.5 0 0 1 2.5 2.5V6.5\"/><path d=\"M6.75 6.5l.66 11.8a3 3 0 0 0 3 2.82h6.14L17.25 6.5\" stroke-linejoin=\"miter\"/><path d=\"M12 11.25v5.25\"/></svg>","chevron-right":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.75 5.5l6.5 6.5-6.5 6.5\" stroke-linejoin=\"miter\"/></svg>","chevron-down":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 8.75l6.5 6.5 6.5-6.5\" stroke-linejoin=\"miter\"/></svg>","refresh":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9.87A8.28 8.28 0 0 1 19.5 8.5M19.5 4v4.5H15M20 14.13A8.28 8.28 0 0 1 4.5 15.5M4.5 20v-4.5H9\" stroke-linejoin=\"miter\"/></svg>","settings":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.44 14.32Q17.21 14.88 17.62 15.44L18.18 16.2Q18.59 16.76 18.1 17.25L17.25 18.1Q16.76 18.59 16.2 18.18L15.44 17.62Q14.88 17.21 14.32 17.44L14.21 17.49Q13.64 17.72 13.54 18.41L13.4 19.33Q13.3 20.03 12.6 20.03L11.4 20.03Q10.7 20.03 10.6 19.33L10.46 18.41Q10.36 17.72 9.79 17.49L9.68 17.44Q9.12 17.21 8.56 17.62L7.8 18.18Q7.24 18.59 6.75 18.1L5.9 17.25Q5.41 16.76 5.82 16.2L6.38 15.44Q6.79 14.88 6.56 14.32L6.51 14.21Q6.28 13.64 5.59 13.54L4.67 13.4Q3.97 13.3 3.97 12.6L3.97 11.4Q3.97 10.7 4.67 10.6L5.59 10.46Q6.28 10.36 6.51 9.79L6.56 9.68Q6.79 9.12 6.38 8.56L5.82 7.8Q5.41 7.24 5.9 6.75L6.75 5.9Q7.24 5.41 7.8 5.82L8.56 6.38Q9.12 6.79 9.68 6.56L9.79 6.51Q10.36 6.28 10.46 5.59L10.6 4.67Q10.7 3.97 11.4 3.97L12.6 3.97Q13.3 3.97 13.4 4.67L13.54 5.59Q13.64 6.28 14.21 6.51L14.32 6.56Q14.88 6.79 15.44 6.38L16.2 5.82Q16.76 5.41 17.25 5.9L18.1 6.75Q18.59 7.24 18.18 7.8L17.62 8.56Q17.21 9.12 17.44 9.68L17.49 9.79Q17.72 10.36 18.41 10.46L19.33 10.6Q20.03 10.7 20.03 11.4L20.03 12.6Q20.03 13.3 19.33 13.4L18.41 13.54Q17.72 13.64 17.49 14.21Z\"/><circle cx=\"12\" cy=\"12\" r=\"2.3\"/></svg>","eye":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20.7 12c-2.9-3.9-5.4-6.1-8.9-6.1-3.7 0-6.6 2.2-8.55 5.2a1.6 1.6 0 0 0 0 1.8c1.95 3 4.85 5.2 8.55 5.2 3.5 0 6-2.2 8.9-6.1Z\" stroke-linejoin=\"miter\"/><circle cx=\"11.8\" cy=\"12\" r=\"2.6\"/></svg>","keyboard":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h12.24a3 3 0 0 1 3 3v10.24h-15.24a3 3 0 0 1-3-3v-7.24a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/><circle cx=\"7.2\" cy=\"9.6\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"9.6\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.8\" cy=\"9.6\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7.2\" cy=\"14.4\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.8\" cy=\"14.4\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M11.1 14.4h1.8\"/></svg>","info":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.88a8.12 8.12 0 1 0 0 16.24h8.12v-8.12a8.12 8.12 0 0 0-8.12-8.12Z\" stroke-linejoin=\"miter\"/><circle cx=\"12\" cy=\"7.9\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 11.9v4.3\"/></svg>","user":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"6.48\" r=\"3.6\"/><path d=\"M5.38 18.12a4.5 4.5 0 0 1 4.5-4.5h4.24a4.5 4.5 0 0 1 4.5 4.5v3H8.38a3 3 0 0 1-3-3Z\" stroke-linejoin=\"miter\"/></svg>","folder":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h3.1a2 2 0 0 1 1.5.68l1.1 1.26a2 2 0 0 0 1.5.68h5.04a3 3 0 0 1 3 3v7.62H5.88a3 3 0 0 1-3-3V8.38a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/></svg>","git-branch":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6.98\" cy=\"6.98\" r=\"2.6\"/><circle cx=\"17.02\" cy=\"6.98\" r=\"2.6\"/><path d=\"M6.98 14.42a2.6 2.6 0 1 0 0 5.2h2.6v-2.6a2.6 2.6 0 0 0-2.6-2.6Z\" stroke-linejoin=\"miter\"/><path d=\"M6.98 9.58v4.84M17.02 9.58a2.92 2.92 0 0 1-2.92 2.92H6.98\"/></svg>","shuffle":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 7h2.62a3 3 0 0 1 2.5 1.35l4.9 7.3A3 3 0 0 0 16.9 17h1.6M4.38 17h2.62a3 3 0 0 0 2.5-1.35l.3-.45M14.2 8.8l.3-.45A3 3 0 0 1 17 7h1.5\"/><path d=\"M16.4 4.4 19 7l-2.6 2.6\" stroke-linejoin=\"miter\"/><path d=\"M16.4 14.4 19 17l-2.6 2.6\" stroke-linejoin=\"miter\"/></svg>","alert-circle":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.88a8.12 8.12 0 1 0 0 16.24h8.12v-8.12a8.12 8.12 0 0 0-8.12-8.12Z\" stroke-linejoin=\"miter\"/><path d=\"M12 7.6v4.6\"/><circle cx=\"12\" cy=\"16.1\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/></svg>","package":"<svg width=\"22\" height=\"22\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.27 4.3A1.5 1.5 0 0 1 12.73 4.3L18.43 7.47A1.5 1.5 0 0 1 19.2 8.78L19.2 16.1L12.73 19.7A1.5 1.5 0 0 1 11.27 19.7L5.57 16.53A1.5 1.5 0 0 1 4.8 15.22L4.8 8.78A1.5 1.5 0 0 1 5.57 7.47Z\" stroke-linejoin=\"miter\"/><path d=\"M5.2 8.12l6.8 3.78 6.8-3.78M12 11.9v7.9M8.4 5.9l7.2 4\"/></svg>","closeSm":"<svg width=\"9\" height=\"9\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>","minusSm":"<svg width=\"9\" height=\"9\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 12h15.24\"/></svg>","expandSm":"<svg width=\"9\" height=\"9\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 5l-5.2 5.2M5 19l5.2-5.2\"/><path d=\"M14 4.38h5.62V10\" stroke-linejoin=\"miter\"/><path d=\"M10 19.62H4.38V14\" stroke-linejoin=\"miter\"/></svg>","collapseSm":"<svg width=\"9\" height=\"9\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.2 9.8l5.42-5.42M9.8 14.2l-5.42 5.42\"/><path d=\"M13.7 4.7v5.6h5.6\" stroke-linejoin=\"miter\"/><path d=\"M10.3 19.3v-5.6H4.7\" stroke-linejoin=\"miter\"/></svg>","chevDownSm":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 8.75l6.5 6.5 6.5-6.5\" stroke-linejoin=\"miter\"/></svg>","checkSm":"<svg width=\"14\" height=\"14\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.75 12.75l4.5 4.5 10-10\" stroke-linejoin=\"miter\"/></svg>","sunSm":"<svg width=\"15\" height=\"15\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3.3\"/><path d=\"M18.85 12L20.12 12M16.84 16.84L17.74 17.74M12 18.85L12 20.12M7.16 16.84L6.26 17.74M5.15 12L3.88 12M7.16 7.16L6.26 6.26M12 5.15L12 3.88M16.84 7.16L17.74 6.26\"/></svg>","moonSm":"<svg width=\"15\" height=\"15\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19.8 14.25A8.12 8.12 0 1 1 9.75 4.2a7.4 7.4 0 0 0 10.05 10.05Z\"/></svg>","monitorSm":"<svg width=\"15\" height=\"15\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h12.24a3 3 0 0 1 3 3v6.72h-15.24a3 3 0 0 1-3-3v-3.72a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/><path d=\"M12 15.1v3.5M8 18.62h8\"/></svg>","userLig":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"6.48\" r=\"3.6\"/><path d=\"M5.38 18.12a4.5 4.5 0 0 1 4.5-4.5h4.24a4.5 4.5 0 0 1 4.5 4.5v3H8.38a3 3 0 0 1-3-3Z\" stroke-linejoin=\"miter\"/></svg>","folderLig":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.88 5.38h3.1a2 2 0 0 1 1.5.68l1.1 1.26a2 2 0 0 0 1.5.68h5.04a3 3 0 0 1 3 3v7.62H5.88a3 3 0 0 1-3-3V8.38a3 3 0 0 1 3-3Z\" stroke-linejoin=\"miter\"/></svg>","branchLig":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6.98\" cy=\"6.98\" r=\"2.6\"/><circle cx=\"17.02\" cy=\"6.98\" r=\"2.6\"/><path d=\"M6.98 14.42a2.6 2.6 0 1 0 0 5.2h2.6v-2.6a2.6 2.6 0 0 0-2.6-2.6Z\" stroke-linejoin=\"miter\"/><path d=\"M6.98 9.58v4.84M17.02 9.58a2.92 2.92 0 0 1-2.92 2.92H6.98\"/></svg>","alertLig":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.88a8.12 8.12 0 1 0 0 16.24h8.12v-8.12a8.12 8.12 0 0 0-8.12-8.12Z\" stroke-linejoin=\"miter\"/><path d=\"M12 7.6v4.6\"/><circle cx=\"12\" cy=\"16.1\" r=\"1.25\" fill=\"currentColor\" stroke=\"none\"/></svg>","dropletLig":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.9c2.9 2.7 6.62 6.4 6.62 10.6a6.62 6.62 0 0 1-13.24 0C5.38 10.3 9.1 6.6 12 3.9Z\" stroke-linejoin=\"miter\"/></svg>","shuffleSm":"<svg width=\"12\" height=\"12\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4.38 7h2.62a3 3 0 0 1 2.5 1.35l4.9 7.3A3 3 0 0 0 16.9 17h1.6M4.38 17h2.62a3 3 0 0 0 2.5-1.35l.3-.45M14.2 8.8l.3-.45A3 3 0 0 1 17 7h1.5\"/><path d=\"M16.4 4.4 19 7l-2.6 2.6\" stroke-linejoin=\"miter\"/><path d=\"M16.4 14.4 19 17l-2.6 2.6\" stroke-linejoin=\"miter\"/></svg>","panelLeft":"<svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M9 4v16\"/></svg>"};
  const APP_MARKS = {"playground":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-playground-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#ff9ad5\"/><stop offset=\"1\" stop-color=\"#f0419b\"/></linearGradient><linearGradient id=\"am-playground-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f0419b\"/><stop offset=\"1\" stop-color=\"#6d1fc9\"/></linearGradient></defs><path d=\"M68 48L24 90A14 14 0 0 0 24 110L68 152V124L44 100L68 76Z\" fill=\"url(#am-playground-badge1)\"/><path d=\"M132 48L176 90A14 14 0 0 1 176 110L132 152V124L156 100L132 76Z\" fill=\"url(#am-playground-badge2)\"/><path transform=\"translate(100 100) rotate(45)\" d=\"M0 -26H26V0A26 26 0 1 1 0 -26Z\" fill=\"url(#am-playground-badge1)\"/></svg>","cli":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-cli-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#67e8f9\"/><stop offset=\"1\" stop-color=\"#0891b2\"/></linearGradient><linearGradient id=\"am-cli-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop stop-color=\"#0891b2\"/><stop offset=\"1\" stop-color=\"#0f4c81\"/></linearGradient></defs><path d=\"M104 138H169A17 17 0 0 1 186 155V172H121A17 17 0 0 1 104 155Z\" fill=\"url(#am-cli-badge2)\"/><path d=\"M20 32H68L122 88A20 20 0 0 1 122 116L68 172H20L76 102Z\" fill=\"url(#am-cli-badge1)\"/></svg>","icons":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-icons-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fde047\"/><stop offset=\"1\" stop-color=\"#fbab18\"/></linearGradient><linearGradient id=\"am-icons-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fbab18\"/><stop offset=\"1\" stop-color=\"#ea6a05\"/></linearGradient></defs><path transform=\"translate(96 104) rotate(0)\" d=\"M0 -74H74V0A74 74 0 1 1 0 -74Z\" fill=\"none\" stroke=\"url(#am-icons-badge1)\" stroke-width=\"30\"/><path transform=\"translate(113 87) rotate(0)\" d=\"M0 -31H31V0A31 31 0 1 1 0 -31Z\" fill=\"url(#am-icons-badge2)\"/></svg>","settings":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-settings-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7dd3fc\"/><stop offset=\"1\" stop-color=\"#2f7bff\"/></linearGradient><linearGradient id=\"am-settings-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#2f7bff\"/><stop offset=\"1\" stop-color=\"#5b21d6\"/></linearGradient></defs><g fill=\"url(#am-settings-badge2)\"><rect x=\"85\" y=\"14\" width=\"30\" height=\"32\" rx=\"12\"/><rect x=\"85\" y=\"154\" width=\"30\" height=\"32\" rx=\"12\"/><rect x=\"14\" y=\"85\" width=\"32\" height=\"30\" rx=\"12\"/><rect x=\"154\" y=\"85\" width=\"32\" height=\"30\" rx=\"12\"/></g><path transform=\"translate(100 100) rotate(0)\" d=\"M0 -56H56V0A56 56 0 1 1 0 -56Z\" fill=\"none\" stroke=\"url(#am-settings-badge1)\" stroke-width=\"26\"/><path transform=\"translate(100 100) rotate(0)\" d=\"M0 -26H26V0A26 26 0 1 1 0 -26Z\" fill=\"url(#am-settings-badge2)\"/></svg>","packages":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-packages-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c4b5fd\"/><stop offset=\"1\" stop-color=\"#a78bfa\"/></linearGradient><linearGradient id=\"am-packages-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a78bfa\"/><stop offset=\"1\" stop-color=\"#7c3aed\"/></linearGradient><linearGradient id=\"am-packages-badge3\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21d6\"/></linearGradient></defs><path transform=\"translate(138 62) rotate(0)\" d=\"M0 -46H46V0A46 46 0 1 1 0 -46Z\" fill=\"url(#am-packages-badge1)\"/><path transform=\"translate(100 100) rotate(0)\" d=\"M0 -46H46V0A46 46 0 1 1 0 -46Z\" fill=\"url(#am-packages-badge2)\"/><path transform=\"translate(62 138) rotate(0)\" d=\"M0 -46H46V0A46 46 0 1 1 0 -46Z\" fill=\"url(#am-packages-badge3)\"/></svg>","wave":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-wave-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#38e1f5\"/><stop offset=\"1\" stop-color=\"#1f7bff\"/></linearGradient><linearGradient id=\"am-wave-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#4f7dff\"/><stop offset=\"1\" stop-color=\"#5b3df5\"/></linearGradient><linearGradient id=\"am-wave-badge3\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#8b5cf6\"/><stop offset=\"1\" stop-color=\"#c026d3\"/></linearGradient><mask id=\"am-wave-badgem\"><rect width=\"200\" height=\"200\" fill=\"#fff\"/><path transform=\"translate(100 90) rotate(-45)\" d=\"M0 -57H57V0A57 57 0 1 1 0 -57Z\" stroke=\"#000\" stroke-width=\"16\"/></mask><mask id=\"am-wave-badgen\"><rect width=\"200\" height=\"200\" fill=\"#fff\"/><path transform=\"translate(100 114) rotate(-45)\" d=\"M0 -57H57V0A57 57 0 1 1 0 -57Z\" stroke=\"#000\" stroke-width=\"16\"/></mask></defs><g mask=\"url(#am-wave-badgen)\"><path transform=\"translate(100 138) rotate(-45)\" d=\"M0 -57H57V0A57 57 0 1 1 0 -57Z\" fill=\"url(#am-wave-badge3)\"/></g><g mask=\"url(#am-wave-badgem)\"><path transform=\"translate(100 114) rotate(-45)\" d=\"M0 -57H57V0A57 57 0 1 1 0 -57Z\" fill=\"url(#am-wave-badge2)\"/></g><path transform=\"translate(100 90) rotate(-45)\" d=\"M0 -57H57V0A57 57 0 1 1 0 -57Z\" fill=\"url(#am-wave-badge1)\"/></svg>","search":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-search-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#5eead4\"/><stop offset=\"1\" stop-color=\"#12b5a6\"/></linearGradient><linearGradient id=\"am-search-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#12b5a6\"/><stop offset=\"1\" stop-color=\"#0b6f7d\"/></linearGradient></defs><path d=\"M126 126L168 168\" fill=\"none\" stroke=\"url(#am-search-badge2)\" stroke-width=\"28\" stroke-linecap=\"round\"/><path transform=\"translate(86 86) rotate(0)\" d=\"M0 -54H54V0A54 54 0 1 1 0 -54Z\" fill=\"none\" stroke=\"url(#am-search-badge1)\" stroke-width=\"24\"/><path transform=\"translate(96 76) rotate(0)\" d=\"M0 -18H18V0A18 18 0 1 1 0 -18Z\" fill=\"url(#am-search-badge2)\"/></svg>","start":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-start-badge1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a3e635\"/><stop offset=\"1\" stop-color=\"#22b455\"/></linearGradient><linearGradient id=\"am-start-badge2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#22b455\"/><stop offset=\"1\" stop-color=\"#047a55\"/></linearGradient></defs><path transform=\"translate(100 100) rotate(0)\" d=\"M0 -70H70V0A70 70 0 1 1 0 -70Z\" fill=\"none\" stroke=\"url(#am-start-badge1)\" stroke-width=\"24\"/><path transform=\"translate(116 84) rotate(0)\" d=\"M0 -26H26V0A26 26 0 1 1 0 -26Z\" fill=\"url(#am-start-badge1)\"/><path transform=\"translate(84 116) rotate(180)\" d=\"M0 -26H26V0A26 26 0 1 1 0 -26Z\" fill=\"url(#am-start-badge2)\"/></svg>","brish":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-brish-badgestem\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#4d6f93\"/><stop offset=\"1\" stop-color=\"#24425f\"/></linearGradient><linearGradient id=\"am-brish-badgeup\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c9e8f3\"/><stop offset=\"1\" stop-color=\"#7dbfe0\"/></linearGradient><linearGradient id=\"am-brish-badgedown\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#1c6ea8\"/><stop offset=\"1\" stop-color=\"#4aa6d6\"/></linearGradient></defs><path d=\"M29 10H60V50H100V140H60V190H29Z\" fill=\"url(#am-brish-badgestem)\"/><path transform=\"translate(106 57) rotate(-90)\" d=\"M0 -47H47V0A47 47 0 1 1 0 -47Z\" fill=\"url(#am-brish-badgeup)\"/><path transform=\"translate(114 135) rotate(180)\" d=\"M0 -55H55V0A55 55 0 1 1 0 -55Z\" fill=\"url(#am-brish-badgedown)\"/></svg>","brishSm":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-brish-bshstem\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#4d6f93\"/><stop offset=\"1\" stop-color=\"#24425f\"/></linearGradient><linearGradient id=\"am-brish-bshup\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c9e8f3\"/><stop offset=\"1\" stop-color=\"#7dbfe0\"/></linearGradient><linearGradient id=\"am-brish-bshdown\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#1c6ea8\"/><stop offset=\"1\" stop-color=\"#4aa6d6\"/></linearGradient></defs><path d=\"M29 10H60V50H100V140H60V190H29Z\" fill=\"url(#am-brish-bshstem)\"/><path transform=\"translate(106 57) rotate(-90)\" d=\"M0 -47H47V0A47 47 0 1 1 0 -47Z\" fill=\"url(#am-brish-bshup)\"/><path transform=\"translate(114 135) rotate(180)\" d=\"M0 -55H55V0A55 55 0 1 1 0 -55Z\" fill=\"url(#am-brish-bshdown)\"/></svg>","brishAbout":"<svg class=\"bs-mark\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" aria-hidden=\"true\"><defs><linearGradient id=\"am-brish-aboutstem\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#4d6f93\"/><stop offset=\"1\" stop-color=\"#24425f\"/></linearGradient><linearGradient id=\"am-brish-aboutup\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c9e8f3\"/><stop offset=\"1\" stop-color=\"#7dbfe0\"/></linearGradient><linearGradient id=\"am-brish-aboutdown\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#1c6ea8\"/><stop offset=\"1\" stop-color=\"#4aa6d6\"/></linearGradient></defs><path d=\"M29 10H60V50H100V140H60V190H29Z\" fill=\"url(#am-brish-aboutstem)\"/><path transform=\"translate(106 57) rotate(-90)\" d=\"M0 -47H47V0A47 47 0 1 1 0 -47Z\" fill=\"url(#am-brish-aboutup)\"/><path transform=\"translate(114 135) rotate(180)\" d=\"M0 -55H55V0A55 55 0 1 1 0 -55Z\" fill=\"url(#am-brish-aboutdown)\"/></svg>"};
  const PACKAGES_LIST = [{...{"id":"js","name":"@brishstack/js","color":"#2f7bff","stat":"Signals · SSR","desc":"Fine-grained reactivity, stores, streaming SSR, and hydration."},href:__URLS.js},{...{"id":"css","name":"@brishstack/css","color":"#12b5a6","stat":"62 classes · safe","desc":"Tailwind-familiar utility classes with hostile-input safety."},href:__URLS.css},{...{"id":"primitives","name":"@brishstack/primitives","color":"#8b5cf6","stat":"45 primitives","desc":"Unstyled keyboard, focus, and ARIA behavior for any design."},href:__URLS.primitives},{...{"id":"icons","name":"@brishstack/icons","color":"#fbab18","stat":"304 · 32 logos","desc":"Stroke & fill icon pairs plus brand logos, tree-shakable."},href:__URLS.icons},{...{"id":"ui","name":"@brishstack/ui","color":"#f0419b","stat":"84 components","desc":"Accessible finished components with an integrated Theme Builder."},href:__URLS.ui},{...{"id":"router","name":"@brishstack/router","color":"#22b455","stat":"5.3 kB core","desc":"Type-safe routing for BrishStack, vanilla JS, or React."},href:__URLS.router},{...{"id":"press","name":"@brishstack/press","color":"#ff6a3d","stat":"Markdown · 3.3 kB","desc":"Markdown docs sites with softNav, JSON-LD, and llms.txt."},href:__URLS.press},{...{"id":"editor","name":"@brishstack/editor","color":"#f43f5e","stat":"Blocks · any framework","desc":"A block editor for any framework, or none. The result is plain JSON."},href:__URLS.editor},{...{"id":"cli","name":"@brishstack/cli","color":"#0891b2","stat":"brishstack · bstack","desc":"Interactive wizard, live dev hub, doctor, and lockstep upgrades."},href:__DOCS + "/cli/"}];
  // make-dock.mjs writes it here, from the guides: how each package is installed, and what comes with it.
  const FACTS = {};
  const META = {
    icons: { color: '#fbab18', stat: '304 · 32 logos', desc: 'Stroke & fill icon pairs plus brand logos, tree-shakable.' },
    press: { color: '#ff6a3d', stat: 'Markdown · 3.3 kB', desc: 'Markdown docs sites with softNav, JSON-LD, and llms.txt.' },
    ui: { color: '#f0419b', stat: '84 components', desc: 'Accessible finished components with a live Theme Builder.' },
    primitives: { color: '#8b5cf6', stat: '45 primitives', desc: 'Unstyled keyboard, focus, and ARIA behavior for any design.' },
    js: { color: '#2f7bff', stat: 'Signals · SSR', desc: 'Fine-grained reactivity, stores, streaming SSR, and hydration.' },
    css: { color: '#12b5a6', stat: '62 classes · safe', desc: 'Tailwind-familiar utility classes with hostile-input safety.' },
    router: { color: '#22b455', stat: '5.3 kB core', desc: 'Type-safe routing for BrishStack, vanilla JS, or React.' },
    editor: { color: '#f43f5e', stat: 'Blocks · any framework', desc: 'A block editor for any framework, or none. The result is plain JSON.' },
    cli: { color: '#0891b2', stat: 'brishstack · bstack', desc: 'Interactive wizard, live dev hub, doctor, and lockstep upgrades.' },
  };
  const ACCENTS = [
    ['Sky', '#0ea5e9'], ['Blue', '#2f7bff'], ['Violet', '#8b5cf6'], ['Pink', '#f0419b'],
    ['Coral', '#ff6a3d'], ['Amber', '#fbab18'], ['Teal', '#12b5a6'], ['Green', '#22b455'],
  ];
  const ICON_COLORS = [
    ['Current', 'currentColor'], ['Blue', '#2f7bff'], ['Violet', '#8b5cf6'], ['Pink', '#f0419b'],
    ['Amber', '#fbab18'], ['Teal', '#12b5a6'], ['Green', '#22b455'],
  ];
  const PMS = ['npm', 'pnpm', 'yarn', 'bun'];
  const MIN_TOP = 68;
  const DOCK_CLEARANCE = 88;

  const VISITOR_PREFIXES = ['guest', 'visitor', 'dev', 'maker', 'drop'];
  const RESERVED_USERS = new Set(['root', 'admin', 'system', 'brishstack', 'kernel', 'daemon', 'wheel']);
  function randomVisitorName() {
    const p = VISITOR_PREFIXES[Math.floor(Math.random() * VISITOR_PREFIXES.length)];
    const n = 100 + Math.floor(Math.random() * 900);
    return p + '-' + n;
  }
  function sanitizeUsername(raw) {
    const clean = String(raw || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 18);
    if (!clean || RESERVED_USERS.has(clean)) return null;
    return clean;
  }

  const state = {
    themePref: 'system',
    accent: '#0ea5e9',
    cornerStyle: 'raindrop',
    settingsTab: 'appearance',
    settingsQuery: '',
    dockMag: true,
    dockScale: 1.4,
    dockSize: 48,
    dockAutoHide: false,
    dockShowDots: true,
    winBlur: 30,
    winShadow: 'balanced',
    genieMs: 480,
    storm: false,
    paused: false,
    cloudCards: true,
    pm: 0,
    termUser: randomVisitorName(),
    bshFontSize: 13,
    bshShowGit: true,
    reduceMotion: false,
    reduceTransparency: false,
    highContrast: false,
    uiScale: 'default',
    slashShortcut: true,
    pkgCat: 'all',
    pkgQuery: '',
    zTop: 50,
    focusedId: null,
    // Icon finder state
    catalog: null,
    ifCat: 'All',
    ifQuery: '',
    ifStyle: 'stroke',
    ifSize: 22,
    ifStroke: 1.75,
    ifColor: 'currentColor',
    ifSelected: 'droplet',
    ifCodeTab: 'jsx',
    // bsh terminal state
    termHistory: [],
    termHistIdx: -1,
    bshRawDev: false,
  };
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
  let stormTimer = null;
  let toastTimer = null;

  // The words in Bangla come only for those who read them, now or after a change of the language.
  let bangla = null;
  const inBangla = () => document.documentElement.lang === 'bn';
  async function loadBangla() {
    if (inBangla() && !bangla) bangla = await import('/assets/dock-bn.js').catch(() => null);
  }
  loadBangla();
  /** A search finds the English words, and in Bangla those of Bangla too. */
  const has = (query, ...texts) => texts.some((text) => text.toLowerCase().includes(query) || (inBangla() && bangla?.say(text)?.toLowerCase().includes(query)));

  const desktop = document.getElementById('macDesktop');
  /** All of the home page. It is kept when the reader goes to another page, and put back later. */
  const stage = desktop.closest('.front-docs-minimal');
  const isHome = () => stage.isConnected;
  const dockWrap = document.querySelector('.mac-dock-wrap');
  const dockHotzone = document.getElementById('macDockHotzone');
  const dock = document.getElementById('macDock');
  const slots = [...dock.querySelectorAll('.mac-dock-slot')];
  const rainEl = document.querySelector('.rain');
  const canvas = document.querySelector('.rain canvas');
  const nativeToggle = document.querySelector('[data-rain-toggle]');
  const nativeDrops = [...document.querySelectorAll('.drops li')];

  function toast(msg) {
    const el = document.getElementById('macToast');
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 1500);
  }

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toPascal(name) {
    return name.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('') + 'Icon';
  }
  function sliderPct(val, min, max) {
    return (((val - min) / (max - min)) * 100).toFixed(1) + '%';
  }

  // ---------------- Theme System (Light / Dark / System) ----------------
  function resolveTheme(pref) {
    return pref === 'system' ? (mediaDark.matches ? 'dark' : 'light') : pref;
  }
  function syncIframeTheme() {
    const frame = document.getElementById('pgFrame');
    if (frame?.contentWindow) {
      frame.contentWindow.postMessage({ type: 'theme', theme: resolveTheme(state.themePref) }, '*');
      // It is a page of our own, and changes its words by itself.
      if (frame.contentDocument?.documentElement) frame.contentDocument.documentElement.lang = document.documentElement.lang;
    }
  }
  function updateThemeUI() {
    document.querySelectorAll('[data-os-theme]').forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.osTheme === state.themePref);
    });
    const sysSub = document.getElementById('osSysResolved');
    if (sysSub) sysSub.textContent = 'Matches OS (' + (mediaDark.matches ? 'Dark' : 'Light') + ')';
  }
  /** As press and the menu in the header keep it. The observer below does the rest. */
  function applyTheme(pref) {
    const theme = pref === 'light' || pref === 'dark' ? pref : 'device';
    const { classList, dataset } = document.documentElement;
    classList.remove('light', 'dark', 'device');
    classList.add(theme);
    dataset.theme = theme;
    try { localStorage.setItem('press-theme', theme); } catch {}
    readTheme();
  }
  function readTheme() {
    const { theme } = document.documentElement.dataset;
    state.themePref = theme === 'light' || theme === 'dark' ? theme : 'system';
    syncIframeTheme();
    updateThemeUI();
  }
  new MutationObserver(readTheme).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  mediaDark.addEventListener('change', () => {
    if (isHome()) readTheme();
  });

  // ---------------- Spotlight-Style Centered Search ----------------
  let searchDlg;
  let searchInput;
  let searchHits;
  let spotIdx = 0;
  let spotMatches = [];

  const SPOTLIGHT_ITEMS = [
    { id: 'win-playground', title: 'Full Playground', sub: 'Open live @brishstack/js editor & preview window', badge: 'Window', mark: 'playground', run: () => openWindow('playground') },
    { id: 'win-cli', title: 'CLI Studio', sub: 'Open interactive brishstack / bstack terminal', badge: 'Window', mark: 'cli', run: () => openWindow('cli') },
    { id: 'win-icons', title: 'Icon Finder', sub: 'Browse all 336 icons (stroke & fill) with live inspector', badge: 'Window', mark: 'icons', run: () => openWindow('icons') },
    { id: 'win-settings', title: 'System Settings', sub: 'Appearance, Desktop & Dock, Rain, Shell, Accessibility & Shortcuts', badge: 'Window', mark: 'settings', run: () => openWindow('settings') },
    { id: 'win-packages', title: 'Packages Directory', sub: 'Compare all 9 BrishStack packages & verified stats', badge: 'Window', mark: 'packages', run: () => openWindow('packages') },
    { id: 'act-wave', title: 'Rain Wave', sub: 'Sweep a wave of rain across BRISHSTACK', badge: 'Action', mark: 'wave', run: () => waveAcross(820, 15) },
    { id: 'act-theme', title: 'Toggle Light / Dark', sub: 'Switch desktop appearance mode', badge: 'Action', icon: 'sun', bg: 'linear-gradient(145deg,#64748b,#0f172a)', run: () => applyTheme(resolveTheme(state.themePref) === 'dark' ? 'light' : 'dark') },
    { id: 'doc-start', title: 'Start Guide', sub: 'Start with a small app using BrishStack', badge: 'Guide', mark: 'start', href: __DOCS + '/start/' },
    { id: 'doc-cli', title: 'One CLI for the ecosystem', sub: 'brishstack & bstack interactive wizard, dev hub, doctor', badge: 'Guide', mark: 'cli', href: __DOCS + '/cli/' },
    { id: 'doc-learn', title: 'Learn · Build an order desk', sub: '7-step course across classes, signals, components, icons', badge: 'Guide', mark: 'brish', href: __DOCS + '/learn/' },
    { id: 'doc-from-react', title: 'Coming from React or Vue', sub: 'The same things side by side, and what is different', badge: 'Guide', mark: 'start', href: __DOCS + '/from-react/' },
    { id: 'doc-forms', title: 'A form from start to finish', sub: 'Errors, focus, saving and what to do when it fails', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/forms/' },
    { id: 'doc-sign-in', title: 'Sign-in and protected pages', sub: 'Ask before a page opens, and come back to it', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/sign-in/' },
    { id: 'doc-data', title: 'Load data', sub: 'Waiting, errors and changes that show at once', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/data/' },
    { id: 'doc-theme', title: 'One theme for everything', sub: 'Colours, corners, light and dark across all packages', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/theme/' },
    { id: 'doc-server', title: 'Draw pages on a server', sub: 'Server rendering with js, router and css', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/server/' },
    { id: 'doc-testing', title: 'Test your app', sub: 'Functions, components and the whole app', badge: 'Guide', mark: 'brish', href: __DOCS + '/guides/testing/' },
    { id: 'doc-playground', title: 'Playground Page', sub: 'Open the full-page BrishStack playground', badge: 'Page', mark: 'playground', href: __DOCS + '/playground/' },
    { id: 'doc-examples', title: 'Examples', sub: 'Finished apps and starter patterns', badge: 'Page', mark: 'brish', href: __DOCS + '/examples/' },
    { id: 'doc-packages', title: 'Which package?', sub: 'Guide to picking the right BrishStack package', badge: 'Page', mark: 'packages', href: __DOCS + '/packages/' },
    { id: 'doc-project', title: 'Project Status', sub: 'Status, roadmap, versions, browsers, benchmarks & security', badge: 'Page', mark: 'brish', href: __DOCS + '/project/' },
    ...PACKAGES_LIST.map((p) => ({
      id: 'pkg-' + p.id,
      title: p.name,
      sub: p.desc,
      badge: p.stat,
      icon: 'box',
      bg: `linear-gradient(145deg,${p.color},color-mix(in oklab,${p.color} 68%,#000))`,
      href: p.href,
    })),
  ];

  // The pages of all sites and the search of every other page. They come with the first letter typed.
  let guides;
  let findIn;
  let guidesFrom;
  let guideTries = 0;
  async function loadGuides() {
    const from = document.querySelector('[data-search]')?.dataset.search;
    if (!from || from === guidesFrom) return;
    guidesFrom = from;
    guides = undefined;
    searchDlg.dataset.state = 'waiting';
    // A browser may remember that an address failed, so each try has its own.
    const tried = `?${guideTries++}`;
    const [pages, engine] = await Promise.all([import(from + tried), import('/assets/search.js' + tried)]).catch(() => []);
    if (from !== guidesFrom) return;
    if (engine) {
      guides = engine.openIndex(pages.default);
      findIn = engine.search;
    } else guidesFrom = undefined;
    searchDlg.dataset.state = engine ? 'ready' : 'failed';
    if (searchDlg.open) renderSpotlight(searchInput.value);
  }
  const wordsIn = (text) => text.toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  /** Whether each of these words starts one of the text, in English or, in Bangla, in both. */
  const fits = (words, text) => {
    const all = wordsIn(`${text} ${(inBangla() && bangla?.say(text)) || ''}`);
    return words.length > 0 && words.every((word) => all.some((one) => one.startsWith(word)));
  };
  /** What has the words in its name, then the guides as every page ranks them, then what only says them. */
  function findAll(typed) {
    const words = wordsIn(typed);
    const named = SPOTLIGHT_ITEMS.filter((it) => fits(words, it.title));
    const told = SPOTLIGHT_ITEMS.filter((it) => !named.includes(it) && fits(words, `${it.title} ${it.sub} ${it.badge}`));
    const path = (href) => href?.replace(__DOCS, '').replace(/^\/bn\//, '/');
    const shown = new Set(named.map((it) => path(it.href)));
    const found = guides ? findIn(guides, typed, document.documentElement.lang) : { results: [], some: false };
    const pages = found.results
      .filter(({ href }) => !shown.has(path(href)))
      .map((it) => ({ ...it, isGuide: true, badge: 'Guide', mark: 'brish', href: new URL(it.href, location.origin).href, lang: it.language }));
    for (const it of pages) shown.add(path(it.href.replace(location.origin, '')));
    return { items: [...named, ...pages, ...told.filter((it) => !shown.has(path(it.href)))], some: found.some && !named.length };
  }
  let tellTimer;
  /** Says how many there are, once the typing stops: a screen reader would begin again with each letter. */
  function tellFound(typed, some) {
    const told = searchDlg.querySelector('[role=status]');
    const count = spotMatches.length;
    const { results, none, part } = told.dataset;
    const text = !typed || !guides ? '' : !count ? none : some ? part : results.replace(':count', count.toLocaleString(document.documentElement.lang));
    clearTimeout(tellTimer);
    if (told.textContent === text) return;
    told.textContent = '';
    tellTimer = setTimeout(() => { told.textContent = text; }, 400);
  }
  function renderSpotlight(query = '') {
    if (!searchHits) return;
    const typed = query.trim();
    const { items, some } = typed ? findAll(typed) : { items: SPOTLIGHT_ITEMS.slice(0, 7), some: false };
    spotMatches = items;
    searchHits.hidden = !items.length;
    searchInput.setAttribute('aria-expanded', String(items.length > 0));
    searchDlg.toggleAttribute('data-part', some);
    tellFound(typed, some);
    const sub = (it) => it.isGuide
      ? `<span class="spot-sub spot-text">${it.heading ? `<b>${escHtml(it.heading)}</b> · ` : ''}${it.text.map(([part, marked]) => (marked ? `<mark>${escHtml(part)}</mark>` : escHtml(part))).join('')}</span>`
      : `<span class="spot-sub">${escHtml(it.sub)}</span>`;
    searchHits.innerHTML = items.map((it, i) => `
      <button type="button" class="spot-hit" id="search:${i + 1}" role="option" tabindex="-1" data-spot-idx="${i}" data-href="${escHtml(it.href || '')}" aria-selected="false">
        <span class="spot-ico"${it.mark ? '' : ` style="background:${it.bg};border:0"`}>${it.mark ? (APP_MARKS[it.mark] || ICONS.box) : (ICONS[it.icon] || ICONS.box)}</span>
        <span class="spot-main"${it.lang ? ` lang="${it.lang}"` : ''}>
          <span class="spot-title">${escHtml(it.title)}</span>
          ${sub(it)}
        </span>
        <span class="spot-badge">${it.badge}</span>
      </button>
    `).join('');
    searchHits.scrollTop = 0;
    searchInput.removeAttribute('aria-activedescendant');
    spotIdx = 0;
    updateSpotSelection(0);
  }
  function updateSpotSelection(nextIdx) {
    if (!spotMatches.length || !searchHits) return;
    spotIdx = (nextIdx + spotMatches.length) % spotMatches.length;
    [...searchHits.querySelectorAll('.spot-hit')].forEach((el, i) => {
      el.setAttribute('aria-selected', String(i === spotIdx));
      if (i === spotIdx) {
        el.scrollIntoView({ block: 'nearest' });
        searchInput.setAttribute('aria-activedescendant', el.id);
      }
    });
  }
  function runSpotItem(item) {
    if (!item || !searchDlg) return;
    searchDlg.close();
    if (item.run) item.run();
    else if (item.href) {
      // As a link, so that press can open it without a reload.
      const link = document.createElement('a');
      // A guide that was found has the address of its language.
      link.href = inBangla() && !item.isGuide ? item.href.replace(__DOCS + '/', __DOCS + '/bn/') : item.href;
      stage.append(link);
      link.click();
      link.remove();
    }
  }
  function openSearch() {
    if (!searchDlg) return;
    hideCard();
    if (!searchDlg.open && searchDlg.showModal) searchDlg.showModal();
    if (searchInput?.value) loadGuides();
    renderSpotlight(searchInput?.value || '');
    searchInput?.focus();
    searchInput?.select();
  }
  function bindSearch() {
    const dlg = document.querySelector('dialog.press-search');
    if (!dlg || dlg === searchDlg) return;
    searchDlg = dlg;
    searchInput = dlg.querySelector('input');
    searchHits = dlg.querySelector('.hits');
    searchDlg.dataset.state = 'ready';
    searchDlg.addEventListener('click', (e) => {
      if (e.target === searchDlg) { searchDlg.close(); return; }
      const row = e.target.closest('[data-spot-idx]');
      if (row) runSpotItem(spotMatches[Number(row.dataset.spotIdx)]);
    });
    searchDlg.addEventListener('mousemove', (e) => {
      const row = e.target.closest('[data-spot-idx]');
      if (row) {
        const idx = Number(row.dataset.spotIdx);
        if (idx !== spotIdx) updateSpotSelection(idx);
      }
    });
    searchInput?.addEventListener('input', (e) => { loadGuides(); renderSpotlight(e.target.value); });
    // The keyboard of a phone may stand over the page.
    const fill = () => dlg.style.setProperty('--room', `${visualViewport.height * visualViewport.scale}px`);
    visualViewport?.addEventListener('resize', fill);
    if (visualViewport) fill();
    searchInput?.addEventListener('keydown', (e) => {
      // Enter and the arrows are for the letters that are still being put together.
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); updateSpotSelection(spotIdx + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); updateSpotSelection(spotIdx - 1); }
      else if (e.key === 'Enter' && spotMatches[spotIdx]) { e.preventDefault(); runSpotItem(spotMatches[spotIdx]); }
    });
  }
  bindSearch();
  // Another language comes without a reload, and with a box of its own.
  new MutationObserver(() => {
    if (isHome()) bindSearch();
    loadBangla();
    syncIframeTheme();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  // Here and not at the window, where press listens: its search would load, find nothing typed and empty our list.
  document.addEventListener('click', (e) => {
    const button = e.target.closest?.('[data-search-button]');
    if (!button || !isHome()) return;
    e.stopPropagation();
    button.focus(); // not every browser does, and the focus comes back to it
    openSearch();
  });

  // ---------------- Real rain.js physics drivers ----------------
  function pourAt(fracX, fracY = 0.24, holdMs = 200) {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const x = r.left + r.width * fracX;
    const y = r.top + r.height * fracY;
    canvas.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y, bubbles: true, pointerId: 401 }));
    setTimeout(() => window.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y, bubbles: true, pointerId: 401 })), holdMs);
  }
  function waveAcross(durationMs = 820, steps = 15) {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const startX = r.left + r.width * 0.08;
    const endX = r.left + r.width * 0.92;
    const y = r.top + r.height * 0.24;
    canvas.dispatchEvent(new PointerEvent('pointerdown', { clientX: startX, clientY: y, bubbles: true, pointerId: 402 }));
    for (let i = 1; i <= steps; i++) {
      setTimeout(() => {
        const x = startX + ((endX - startX) * i) / steps;
        rainEl.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, bubbles: true, pointerId: 402 }));
      }, (durationMs * i) / steps);
    }
    setTimeout(() => window.dispatchEvent(new PointerEvent('pointerup', { clientX: endX, clientY: y, bubbles: true, pointerId: 402 })), durationMs + 90);
  }
  function fillSweep(durationMs = 1150) {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const y = r.top + r.height * 0.2;
    const steps = 22;
    canvas.dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + r.width * 0.1, clientY: y, bubbles: true, pointerId: 403 }));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const frac = 0.08 + 0.84 * (0.5 - 0.5 * Math.cos(t * Math.PI * 3));
      setTimeout(() => {
        rainEl.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + r.width * frac, clientY: y, bubbles: true, pointerId: 403 }));
      }, durationMs * t);
    }
    setTimeout(() => window.dispatchEvent(new PointerEvent('pointerup', { clientX: r.left + r.width * 0.5, clientY: y, bubbles: true, pointerId: 403 })), durationMs + 80);
  }
  function setStorm(on) {
    state.storm = on;
    clearInterval(stormTimer);
    stormTimer = null;
    if (on) {
      pourAt(0.25 + Math.random() * 0.5, 0.22, 240);
      stormTimer = setInterval(() => pourAt(0.08 + Math.random() * 0.84, 0.18 + Math.random() * 0.12, 240), 650);
    }
    const sw = document.getElementById('osStormSw');
    if (sw) sw.setAttribute('aria-checked', String(on));
  }
  function setRainActive(active) {
    const wantPaused = !active;
    if (wantPaused !== state.paused) {
      if (nativeToggle) nativeToggle.click();
      state.paused = wantPaused;
    }
    const sw = document.getElementById('osRainSw');
    if (sw) sw.setAttribute('aria-checked', String(!state.paused));
  }

  function syncDropsInto(strip) {
    if (!strip) return;
    if (strip.children.length !== nativeDrops.length) {
      strip.innerHTML = nativeDrops.map((li) => `<i style="${li.getAttribute('style') || ''}"></i>`).join('');
    }
    nativeDrops.forEach((src, i) => {
      const dst = strip.children[i];
      if (!dst) return;
      dst.style.setProperty('--full', src.style.getPropertyValue('--full') || '0%');
      dst.classList.toggle('full', src.classList.contains('full'));
    });
  }
  const dropsObserver = new MutationObserver(() => syncDropsInto(document.getElementById('wLiveDrops')));
  nativeDrops.forEach((li) => dropsObserver.observe(li, { attributes: true, attributeFilter: ['style', 'class'] }));

  // ---------------- Zero-Overlap 120fps rAF Spring Dock Magnification + Auto-Hide ----------------
  function setDockAutoHide(on) {
    state.dockAutoHide = on;
    document.documentElement.classList.toggle('dock-autohide', on);
    dockWrap?.classList.toggle('is-autohide', on);
    if (!on) dockWrap?.classList.remove('is-revealed');
  }
  let hideTimer = null;
  const revealDock = () => {
    if (!state.dockAutoHide) return;
    clearTimeout(hideTimer);
    dockWrap?.classList.add('is-revealed');
  };
  const scheduleHideDock = () => {
    if (!state.dockAutoHide) return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => dockWrap?.classList.remove('is-revealed'), 420);
  };
  dockHotzone?.addEventListener('pointerenter', revealDock);
  dock?.addEventListener('pointerenter', revealDock);
  dock?.addEventListener('pointerleave', scheduleHideDock);

  let dockCur = slots.map(() => state.dockSize);
  let dockTgt = slots.map(() => state.dockSize);
  let dockRaf = 0;
  let dockHoveredIdx = -1;
  const DOCK_GAP = 10;
  const DOCK_SEP_AFTER = 4; // 1px divider + 2px margin-inline each side
  const DOCK_SEP_W = 5;

  function getRestCenters() {
    const base = state.dockSize;
    const n = slots.length;
    const totalW = n * base + (n - 1) * DOCK_GAP + DOCK_SEP_W + DOCK_GAP;
    let x = window.innerWidth / 2 - totalW / 2;
    const centers = [];
    for (let i = 0; i < n; i++) {
      centers.push(x + base / 2);
      x += base + DOCK_GAP;
      if (i === DOCK_SEP_AFTER) x += DOCK_SEP_W + DOCK_GAP;
    }
    return centers;
  }
  function paintDockSizes() {
    const base = state.dockSize;
    for (let i = 0; i < slots.length; i++) {
      const sz = dockCur[i];
      const slot = slots[i];
      const app = slot.querySelector('.mac-app');
      const px = sz.toFixed(2) + 'px';
      const lift = Math.max(0, (sz - base) * 0.32);
      slot.style.width = px;
      slot.style.height = px;
      app.style.width = px;
      app.style.height = px;
      app.style.transform = lift > 0.05 ? 'translate3d(0,' + (-lift).toFixed(2) + 'px,0)' : '';
      slot.dataset.tip = String(i === dockHoveredIdx);
    }
  }
  let dockAt = 0;
  function stepDockSpring(now) {
    // By time, not by frame: a slow computer shows fewer steps and is not later. 0.24 of the way in 1/60 s.
    const step = 1 - 0.76 ** (dockAt ? (now - dockAt) * 0.06 : 1);
    dockAt = now;
    let moving = false;
    for (let i = 0; i < slots.length; i++) {
      const diff = dockTgt[i] - dockCur[i];
      if (Math.abs(diff) > 0.06) {
        dockCur[i] += diff * step;
        moving = true;
      } else {
        dockCur[i] = dockTgt[i];
      }
    }
    paintDockSizes();
    if (moving) dockRaf = requestAnimationFrame(stepDockSpring);
    else dockRaf = dockAt = 0;
  }
  function ensureDockLoop(sync = false) {
    if (sync) {
      if (dockRaf) { cancelAnimationFrame(dockRaf); dockRaf = dockAt = 0; }
      for (let i = 0; i < slots.length; i++) dockCur[i] = dockTgt[i];
      paintDockSizes();
      return;
    }
    if (!dockRaf) dockRaf = requestAnimationFrame(stepDockSpring);
  }
  function applyDockMag(pointerX, sync = false) {
    if (!state.dockMag) { resetDockMag(sync); return; }
    const base = state.dockSize;
    const peakAdd = base * (state.dockScale - 1);
    const RADIUS = 155;
    const centers = getRestCenters();
    let bestIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < slots.length; i++) {
      const dist = Math.abs(pointerX - centers[i]);
      if (dist < RADIUS) {
        const wave = 0.5 * (1 + Math.cos((dist / RADIUS) * Math.PI));
        dockTgt[i] = base + peakAdd * wave;
        if (dist < bestDist) { bestDist = dist; bestIdx = i; }
      } else {
        dockTgt[i] = base;
      }
    }
    dockHoveredIdx = bestDist < base * 0.85 ? bestIdx : -1;
    ensureDockLoop(sync || state.reduceMotion);
  }
  function resetDockMag(sync = false) {
    const base = state.dockSize;
    dockHoveredIdx = -1;
    for (let i = 0; i < slots.length; i++) dockTgt[i] = base;
    ensureDockLoop(sync || state.reduceMotion);
  }
  function setDockSize(size) {
    state.dockSize = size;
    document.documentElement.style.setProperty('--dock-icon-size', size + 'px');
    // The icons have a size of their own after the first hover.
    resetDockMag(true);
  }
  dock.addEventListener('pointermove', (e) => applyDockMag(e.clientX));
  dock.addEventListener('pointerleave', () => resetDockMag());

  // ---------------- Larger Default Opening Windows ----------------
  const WIN_SPECS = {
    playground: { title: 'Playground · @brishstack/js', w: 960, h: 550, minW: 400, minH: 360, dx: 0, dy: -6, pad: false, hasSidebar: true },
    cli:        { title: 'bsh — ' + state.termUser + '@brishstack: ~/my-app', w: 800, h: 498, minW: 360, minH: 300, dx: 26, dy: 8, pad: false },
    icons:      { title: 'Icon Finder · 336 icons', w: 920, h: 550, minW: 400, minH: 360, dx: -16, dy: -2, pad: false, hasSidebar: true },
    settings:   { title: 'System Settings', w: 840, h: 548, minW: 380, minH: 360, dx: -18, dy: 4, pad: false, hasSidebar: true },
    packages:   { title: 'Packages · 9 in ecosystem', w: 840, h: 572, minW: 380, minH: 360, dx: 12, dy: 0, pad: false, hasSidebar: true },
  };
  const wins = new Map();

  function initialRect(spec) {
    const maxW = Math.max(360, window.innerWidth - 36);
    const maxH = Math.max(260, window.innerHeight - MIN_TOP - DOCK_CLEARANCE - 16);
    const w = Math.min(spec.w, maxW);
    const h = Math.min(spec.h, maxH);
    const x = Math.max(18, Math.min(window.innerWidth - w - 18, Math.round((window.innerWidth - w) / 2 + (spec.dx || 0))));
    const y = Math.max(MIN_TOP + 8, Math.min(window.innerHeight - h - DOCK_CLEARANCE, Math.round((MIN_TOP + (window.innerHeight - DOCK_CLEARANCE - h)) / 2 + (spec.dy || 0))));
    return { x, y, w, h };
  }

  // ---------------- Window Content Renderers ----------------
  function applyCornerStyle(style) {
    state.cornerStyle = style;
    const br = style === 'rounded' ? '16px' : style === 'sharp' ? '2px' : '5px';
    document.documentElement.style.setProperty('--win-corner-br', br);
  }
  function applyAccessibility() {
    const d = document.documentElement;
    d.classList.toggle('reduce-motion', state.reduceMotion);
    d.classList.toggle('reduce-transparency', state.reduceTransparency);
    d.classList.toggle('high-contrast', state.highContrast);
    d.dataset.uiScale = state.uiScale;
  }
  function resetDesktopDefaults() {
    state.accent = '#0ea5e9';
    state.cornerStyle = 'raindrop';
    state.dockMag = true;
    state.dockScale = 1.4;
    setDockSize(48);
    state.dockAutoHide = false;
    state.dockShowDots = true;
    state.winBlur = 30;
    state.winShadow = 'balanced';
    state.genieMs = 480;
    state.cloudCards = true;
    state.pm = 0;
    state.bshFontSize = 13;
    state.bshShowGit = true;
    state.reduceMotion = false;
    state.reduceTransparency = false;
    state.highContrast = false;
    state.uiScale = 'default';
    state.slashShortcut = true;
    document.documentElement.style.setProperty('--os-accent', state.accent);
    document.documentElement.style.setProperty('--win-blur', state.winBlur + 'px');
    document.documentElement.style.setProperty('--bsh-font-size', state.bshFontSize + 'px');
    document.documentElement.dataset.winShadow = state.winShadow;
    applyCornerStyle('raindrop');
    applyAccessibility();
    dock.classList.remove('hide-dots');
    setDockAutoHide(false);
    applyTheme('system');
    bshRefreshPromptFn?.();
    toast('All settings restored to defaults');
  }

  const SETTINGS_NAV = [
    ['appearance', 'Appearance', 'palette', 'linear-gradient(145deg,#f472b6,#db2777)'],
    ['desktop', 'Desktop & Dock', 'sliders', 'linear-gradient(145deg,#a78bfa,#6d28d9)'],
    ['rain', 'Rain & Stage', 'droplet', 'linear-gradient(145deg,#38bdf8,#0284c7)'],
    ['shell', 'Shell & Terminal', 'terminal', 'linear-gradient(145deg,#22d3ee,#0f4c81)'],
    ['accessibility', 'Accessibility', 'eye', 'linear-gradient(145deg,#34d399,#059669)'],
    ['keyboard', 'Keyboard & Shortcuts', 'keyboard', 'linear-gradient(145deg,#64748b,#334155)'],
    ['about', 'About BrishStack', 'info', 'linear-gradient(145deg,#60a5fa,#1d4ed8)'],
  ];

  const SETTINGS_SEARCH_INDEX = [
    { tab: 'appearance', title: 'Theme Mode', kw: 'light dark system appearance theme' },
    { tab: 'appearance', title: 'System Accent', kw: 'accent color swatch blue pink violet' },
    { tab: 'appearance', title: 'Corner Style', kw: 'corner radius raindrop rounded sharp' },
    { tab: 'appearance', title: 'UI Theme Builder', kw: 'theme builder tokens components ui' },
    { tab: 'desktop', title: 'Dock Icon Size', kw: 'dock icon size resize' },
    { tab: 'desktop', title: 'Magnification', kw: 'dock magnification zoom fish-eye hover' },
    { tab: 'desktop', title: 'Auto-Hide Dock', kw: 'auto hide autohide dock reveal' },
    { tab: 'desktop', title: 'Running Indicators', kw: 'dots indicators running minimized dock' },
    { tab: 'desktop', title: 'Glass Blur', kw: 'glass blur frost backdrop window' },
    { tab: 'desktop', title: 'Window Elevation', kw: 'shadow elevation depth subtle balanced deep' },
    { tab: 'desktop', title: 'Genie Speed', kw: 'genie animation speed minimize restore funnel' },
    { tab: 'desktop', title: 'Reset Desktop Defaults', kw: 'reset defaults restore' },
    { tab: 'rain', title: 'Live Spectrum', kw: 'rain spectrum meter drops fill' },
    { tab: 'rain', title: 'Active Rainfall', kw: 'rain active pause resume droplets' },
    { tab: 'rain', title: 'Storm Mode', kw: 'storm pour rain random' },
    { tab: 'rain', title: 'Package Cloud Hover Cards', kw: 'cloud hover card logo tooltip' },
    { tab: 'rain', title: 'Rain Wave & Rainbow Fill', kw: 'wave rainbow fill center splash' },
    { tab: 'shell', title: 'Default Package Manager', kw: 'npm pnpm yarn bun package manager' },
    { tab: 'shell', title: 'bsh Font Size', kw: 'bsh terminal shell font size' },
    { tab: 'shell', title: 'Show Git Branch in Prompt', kw: 'git branch prompt bsh dev' },
    { tab: 'accessibility', title: 'Reduce Motion', kw: 'accessibility reduce motion animation instant' },
    { tab: 'accessibility', title: 'Reduce Transparency', kw: 'accessibility transparency opaque solid blur' },
    { tab: 'accessibility', title: 'Increase Contrast', kw: 'accessibility high contrast border' },
    { tab: 'accessibility', title: 'UI Text Scale', kw: 'accessibility text scale compact large' },
    { tab: 'keyboard', title: 'Quick Search Shortcut', kw: 'keyboard shortcut slash search cmd k' },
    { tab: 'keyboard', title: 'Shortcut Reference', kw: 'keyboard shortcuts bsh dev hub esc' },
    { tab: 'about', title: 'About BrishStack', kw: 'about version mit specs packages icons docs' },
  ];

  function renderSettings(body) {
    // Keep persistent sidebar + #osSearch input so typing never loses focus
    if (!body.querySelector('.os-settings')) {
      body.innerHTML = `
        <div class="os-settings">
          <aside class="os-sidebar" aria-label="Settings categories">
            <div class="os-profile">
              <span class="os-profile-badge">${APP_MARKS.brish}</span>
              <span class="os-profile-info">
                <span class="os-profile-name">BrishStack</span>
                <span class="os-profile-sub">9 packages · MIT</span>
              </span>
            </div>
            <div class="os-search-wrap">
              ${ICONS.search}
              <input type="search" class="os-search" id="osSearch" placeholder="Search settings…" value="${escHtml(state.settingsQuery)}" aria-label="Search settings">
            </div>
            <nav class="os-nav-list" id="osNavList"></nav>
          </aside>
          <section class="os-main" id="osMain"></section>
          <div class="mac-sb-backdrop" data-sb-close aria-hidden="true"></div>
        </div>`;
      const searchEl = body.querySelector('#osSearch');
      searchEl.addEventListener('input', (e) => {
        state.settingsQuery = e.target.value;
        updateSettingsNav(body);
      });
    }
    updateSettingsNav(body);
    renderSettingsPane(body);
  }

  function updateSettingsNav(body) {
    const navList = body.querySelector('#osNavList');
    if (!navList) return;
    const q = state.settingsQuery.trim().toLowerCase();
    if (q) {
      const hits = SETTINGS_SEARCH_INDEX.filter((it) =>
        has(q, it.title, it.kw, it.tab)
      );
      if (!hits.length) {
        navList.innerHTML = '<div style="padding:.6rem .5rem;font-size:.73rem;color:var(--color-quiet)">No matching settings</div>';
        return;
      }
      navList.innerHTML = hits.map((h) => {
        const meta = SETTINGS_NAV.find((n) => n[0] === h.tab);
        return `<button type="button" class="os-search-hit" data-os-jump="${h.tab}"><b>${escHtml(h.title)}</b><span>${meta ? meta[1] : h.tab}</span></button>`;
      }).join('');
      navList.querySelectorAll('[data-os-jump]').forEach((b) => {
        b.onclick = () => {
          state.settingsTab = b.dataset.osJump;
          updateSettingsNav(body);
          renderSettingsPane(body);
        };
      });
      return;
    }
    navList.innerHTML = SETTINGS_NAV.map(([id, label, icon, bg]) => `
      <button type="button" class="os-nav-btn ${state.settingsTab === id ? 'on' : ''}" data-os-tab="${id}">
        <span class="os-nav-ico" style="background:${bg}">${ICONS[icon]}</span>
        <span>${label}</span>
      </button>
    `).join('');
    navList.querySelectorAll('[data-os-tab]').forEach((b) => {
      b.onclick = () => {
        state.settingsTab = b.dataset.osTab;
        updateSettingsNav(body);
        renderSettingsPane(body);
      };
    });
  }

  function renderSettingsPane(body) {
    const main = body.querySelector('#osMain');
    if (!main) return;
    const tab = state.settingsTab;
    const pref = state.themePref;
    const resolved = resolveTheme(pref);
    let pane = '';

    if (tab === 'appearance') {
      pane = `
        <h2 class="os-h2">Appearance</h2>
        <p class="os-label">Theme Mode</p>
        <div class="os-group">
          <div class="os-mode-cards">
            <button type="button" class="os-mode-card ${pref === 'light' ? 'on' : ''}" data-os-theme="light">
              <span class="os-mini-desk light"></span><span>Light</span>
            </button>
            <button type="button" class="os-mode-card ${pref === 'dark' ? 'on' : ''}" data-os-theme="dark">
              <span class="os-mini-desk dark"></span><span>Dark</span>
            </button>
            <button type="button" class="os-mode-card ${pref === 'system' ? 'on' : ''}" data-os-theme="system">
              <span class="os-mini-desk system"></span><span>System</span>
            </button>
          </div>
          <div class="os-row">
            <span class="os-row-sub" id="osSysResolved">${pref === 'system' ? 'Matches OS (' + (resolved === 'dark' ? 'Dark' : 'Light') + ')' : 'Manual override active — switch to System to follow OS'}</span>
          </div>
        </div>
        <p class="os-label">Accent &amp; Geometry</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info">
              <span class="os-row-title">System Accent</span>
              <span class="os-row-sub">Highlights toggles, active tabs, sliders &amp; focus rings</span>
            </div>
            <div class="os-swatches">
              ${ACCENTS.map(([name, hex]) => `<button type="button" class="os-swatch ${state.accent === hex ? 'on' : ''}" style="--sw:${hex}" data-os-accent="${hex}" aria-label="${name}"></button>`).join('')}
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info">
              <span class="os-row-title">Corner Style</span>
              <span class="os-row-sub">Signature bottom-right window corner silhouette</span>
            </div>
            <div class="os-seg">
              <button type="button" class="${state.cornerStyle === 'raindrop' ? 'on' : ''}" data-corner="raindrop">Raindrop</button>
              <button type="button" class="${state.cornerStyle === 'rounded' ? 'on' : ''}" data-corner="rounded">Rounded</button>
              <button type="button" class="${state.cornerStyle === 'sharp' ? 'on' : ''}" data-corner="sharp">Sharp</button>
            </div>
          </div>
        </div>
        <p class="os-label">Component Tokens</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info">
              <span class="os-row-title">UI Theme Builder</span>
              <span class="os-row-sub">Customize all 84 @brishstack/ui components live</span>
            </div>
            <a class="w-btn w-btn-primary" href="${__URLS.ui}/builder/">Open Builder ${ICONS['external-link'].replace('width="22" height="22"', 'width="12" height="12"')}</a>
          </div>
        </div>`;
    } else if (tab === 'desktop') {
      const pvSz = Math.round(state.dockSize * 0.48);
      const pvIcos = [
        ['linear-gradient(145deg,#f472b6,#db2777)', true, false],
        ['linear-gradient(145deg,#22d3ee,#0f4c81)', true, state.dockMag],
        ['linear-gradient(145deg,#34d399,#059669)', false, false],
        ['linear-gradient(145deg,#cbd5e1,#334155)', true, false],
        ['linear-gradient(145deg,#a78bfa,#6d28d9)', false, false],
        ['linear-gradient(145deg,#38bdf8,#0284c7)', false, false],
      ];
      pane = `
        <h2 class="os-h2">Desktop &amp; Dock</h2>
        <div class="os-dock-preview" aria-hidden="true">
          <div class="os-mini-dock ${state.dockAutoHide ? 'autohide' : ''} ${state.dockShowDots ? '' : 'no-dots'}" id="osMiniDock" style="--pv-sz:${pvSz}px;--pv-mag:${(1 + (state.dockScale - 1) * 0.7).toFixed(2)}">
            ${pvIcos.map(([bg, on, mag]) => `<span class="os-mini-ico ${on ? 'on' : ''} ${mag ? 'mag' : ''}" style="--bg:${bg}"></span>`).join('')}
          </div>
        </div>
        <p class="os-label">Dock</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Icon Size</span><span class="os-row-sub">Base size of Dock app icons</span></div>
            <div class="os-slider-wrap">
              <input type="range" class="os-slider" id="osDockSize" min="40" max="58" step="1" value="${state.dockSize}" style="--pct:${sliderPct(state.dockSize, 40, 58)}">
              <span class="os-val" id="osDockSizeVal">${state.dockSize}px</span>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Magnification</span><span class="os-row-sub">Smooth cosine fish-eye zoom on hover</span></div>
            <button type="button" role="switch" class="os-switch" id="osMagSw" aria-checked="${state.dockMag}" aria-label="Dock Magnification"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Zoom Strength</span><span class="os-row-sub">Peak scale factor under cursor</span></div>
            <div class="os-slider-wrap">
              <input type="range" class="os-slider" id="osDockScale" min="1.15" max="1.65" step="0.05" value="${state.dockScale}" ${state.dockMag ? '' : 'disabled'} style="--pct:${sliderPct(state.dockScale, 1.15, 1.65)}">
              <span class="os-val" id="osDockScaleVal">${state.dockScale.toFixed(2)}×</span>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Auto-Hide Dock</span><span class="os-row-sub">Reveal when pointer nears bottom edge</span></div>
            <button type="button" role="switch" class="os-switch" id="osAutoHideSw" aria-checked="${state.dockAutoHide}" aria-label="Auto-Hide Dock"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Running Indicators</span><span class="os-row-sub">Show dots beneath open and minimized apps</span></div>
            <button type="button" role="switch" class="os-switch" id="osDotsSw" aria-checked="${state.dockShowDots}" aria-label="Running Indicators"></button>
          </div>
        </div>
        <p class="os-label">Windows &amp; Glass</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Glass Blur</span><span class="os-row-sub">Backdrop frost intensity on floating windows</span></div>
            <div class="os-slider-wrap">
              <input type="range" class="os-slider" id="osBlur" min="14" max="44" step="1" value="${state.winBlur}" style="--pct:${sliderPct(state.winBlur, 14, 44)}">
              <span class="os-val" id="osBlurVal">${state.winBlur}px</span>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Window Elevation</span><span class="os-row-sub">Shadow depth behind floating windows</span></div>
            <div class="os-seg">
              <button type="button" class="${state.winShadow === 'subtle' ? 'on' : ''}" data-win-shadow="subtle">Subtle</button>
              <button type="button" class="${state.winShadow === 'balanced' ? 'on' : ''}" data-win-shadow="balanced">Balanced</button>
              <button type="button" class="${state.winShadow === 'deep' ? 'on' : ''}" data-win-shadow="deep">Deep</button>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Genie Speed</span><span class="os-row-sub">Minimize &amp; restore funnel duration</span></div>
            <div class="os-row-actions">
              <div class="os-seg">
                <button type="button" class="${state.genieMs === 280 ? 'on' : ''}" data-genie-ms="280">Fast</button>
                <button type="button" class="${state.genieMs === 480 ? 'on' : ''}" data-genie-ms="480">Normal</button>
                <button type="button" class="${state.genieMs === 820 ? 'on' : ''}" data-genie-ms="820">Slow</button>
              </div>
              <button type="button" class="w-btn" id="osTestGenie">Test</button>
            </div>
          </div>
        </div>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Reset All Defaults</span><span class="os-row-sub">Restore Dock, glass, rain, shell &amp; accessibility settings</span></div>
            <button type="button" class="w-btn" id="osResetBtn">${ICONS.refresh.replace('width="22" height="22"', 'width="12" height="12"')} Reset</button>
          </div>
        </div>`;
    } else if (tab === 'rain') {
      pane = `
        <h2 class="os-h2">Rain &amp; Stage</h2>
        <p class="os-label">Letter Fill Meter</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Live Spectrum</span><span class="os-row-sub">Tracks real rain.js water levels across BRISHSTACK</span></div>
            <span class="dk-drops" id="wLiveDrops"></span>
          </div>
        </div>
        <p class="os-label">Atmosphere</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Active Rainfall</span><span class="os-row-sub">Play or pause the rain, the cat and the mice</span></div>
            <button type="button" role="switch" class="os-switch" id="osRainSw" aria-checked="${!state.paused}" aria-label="Active Rainfall"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Storm Mode</span><span class="os-row-sub">Continuous random pours across the wordmark</span></div>
            <button type="button" role="switch" class="os-switch" id="osStormSw" aria-checked="${state.storm}" aria-label="Storm Mode"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Package Cloud Hover Cards</span><span class="os-row-sub">Show frosted stat cards when hovering the 8 floating logos</span></div>
            <button type="button" role="switch" class="os-switch" id="osCloudSw" aria-checked="${state.cloudCards}" aria-label="Package Cloud Hover Cards"></button>
          </div>
        </div>
        <p class="os-label">Quick Triggers</p>
        <div class="os-group">
          <div class="os-row"><span class="os-row-title">Rain Wave</span><button type="button" class="w-btn" id="osWaveBtn">Trigger Wave</button></div>
          <div class="os-row"><span class="os-row-title">Rainbow Fill</span><button type="button" class="w-btn" id="osFillBtn">Fill All Letters</button></div>
          <div class="os-row"><span class="os-row-title">Center Splash</span><button type="button" class="w-btn" id="osSplashBtn">Pour Center</button></div>
        </div>`;
    } else if (tab === 'shell') {
      pane = `
        <h2 class="os-h2">Shell &amp; Terminal</h2>
        <p class="os-label">CLI Defaults</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Default Package Manager</span><span class="os-row-sub">Used in bstack examples and install commands</span></div>
            <div class="os-seg">
              ${PMS.map((p, i) => `<button type="button" class="${state.pm === i ? 'on' : ''}" data-os-pm="${i}">${p}</button>`).join('')}
            </div>
          </div>
        </div>
        <p class="os-label">bsh (Visitor Sandbox)</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Visitor Username</span><span class="os-row-sub">Unprivileged account on @brishstack</span></div>
            <div class="os-row-actions">
              <input type="text" class="os-text-input" id="osTermUser" value="${escHtml(state.termUser)}" maxlength="18" spellcheck="false" aria-label="Visitor username">
              <button type="button" class="w-btn" id="osRandUser">${ICONS.shuffleSm} Random</button>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Font Size</span><span class="os-row-sub">Terminal text size inside bsh window</span></div>
            <div class="os-slider-wrap">
              <input type="range" class="os-slider" id="osBshFont" min="11" max="16" step="1" value="${state.bshFontSize}" style="--pct:${sliderPct(state.bshFontSize, 11, 16)}">
              <span class="os-val" id="osBshFontVal">${state.bshFontSize}px</span>
            </div>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Show Git Branch in Prompt</span><span class="os-row-sub">Displays branch ligature in ${escHtml(state.termUser)}@brishstack prompt</span></div>
            <button type="button" role="switch" class="os-switch" id="osGitSw" aria-checked="${state.bshShowGit}" aria-label="Show Git Branch in Prompt"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">System &amp; Shell</span><span class="os-row-sub">System host is read-only for visitors</span></div>
            <span class="os-val-text">brishstack · /bin/bsh</span>
          </div>
        </div>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Launch Terminal</span><span class="os-row-sub">Open bsh — ${escHtml(state.termUser)}@brishstack: ~/my-app</span></div>
            <button type="button" class="w-btn w-btn-primary" id="osOpenBsh">Open bsh Terminal</button>
          </div>
        </div>`;
    } else if (tab === 'accessibility') {
      pane = `
        <h2 class="os-h2">Accessibility</h2>
        <p class="os-label">Motion &amp; Display</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Reduce Motion</span><span class="os-row-sub">Disables Genie animations, icon bounce &amp; zoom transitions</span></div>
            <button type="button" role="switch" class="os-switch" id="osMotionSw" aria-checked="${state.reduceMotion}" aria-label="Reduce Motion"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Reduce Transparency</span><span class="os-row-sub">Uses solid high-legibility backgrounds on windows &amp; Dock</span></div>
            <button type="button" role="switch" class="os-switch" id="osTransSw" aria-checked="${state.reduceTransparency}" aria-label="Reduce Transparency"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Increase Contrast</span><span class="os-row-sub">Strengthens window borders, hairlines &amp; control outlines</span></div>
            <button type="button" role="switch" class="os-switch" id="osContrastSw" aria-checked="${state.highContrast}" aria-label="Increase Contrast"></button>
          </div>
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">UI Text Scale</span><span class="os-row-sub">Adjusts reading size inside desktop windows</span></div>
            <div class="os-seg">
              <button type="button" class="${state.uiScale === 'compact' ? 'on' : ''}" data-ui-scale="compact">Compact</button>
              <button type="button" class="${state.uiScale === 'default' ? 'on' : ''}" data-ui-scale="default">Default</button>
              <button type="button" class="${state.uiScale === 'large' ? 'on' : ''}" data-ui-scale="large">Large</button>
            </div>
          </div>
        </div>`;
    } else if (tab === 'keyboard') {
      pane = `
        <h2 class="os-h2">Keyboard &amp; Shortcuts</h2>
        <p class="os-label">Quick Search</p>
        <div class="os-group">
          <div class="os-row">
            <div class="os-row-info"><span class="os-row-title">Enable "/" Quick Search</span><span class="os-row-sub">Press slash outside text fields to open Spotlight</span></div>
            <button type="button" role="switch" class="os-switch" id="osSlashSw" aria-checked="${state.slashShortcut}" aria-label="Enable slash quick search"></button>
          </div>
        </div>
        <p class="os-label">Desktop</p>
        <div class="os-group">
          <div class="os-row"><span class="os-row-title">Spotlight Search</span><span class="os-kbd">⌘ K</span></div>
          <div class="os-row"><span class="os-row-title">Close Front Window</span><span class="os-kbd">Esc</span></div>
          <div class="os-row"><span class="os-row-title">Maximize / Restore Window</span><span class="os-kbd">Double-click titlebar</span></div>
        </div>
        <p class="os-label">bsh Terminal</p>
        <div class="os-group">
          <div class="os-row"><span class="os-row-title">Autocomplete command or path</span><span class="os-kbd">Tab</span></div>
          <div class="os-row"><span class="os-row-title">Command history</span><span class="os-kbd">↑ / ↓</span></div>
          <div class="os-row"><span class="os-row-title">Clear screen</span><span class="os-kbd">Ctrl + L</span></div>
          <div class="os-row"><span class="os-row-title">Cancel line / exit raw dev mode</span><span class="os-kbd">Ctrl + C</span></div>
          <div class="os-row"><span class="os-row-title">Line start / end · kill before / after</span><span class="os-kbd">Ctrl + A/E · U/K</span></div>
        </div>
        <p class="os-label">bstack dev (Raw TTY)</p>
        <div class="os-group">
          <div class="os-row"><span class="os-row-title">Open · Add · Theme · Icons · Doctor · Clear · Restart · Quit</span><span class="os-kbd">o a t i d c r q</span></div>
        </div>`;
    } else {
      const specs = [
        ['Packages', '9 (js, css, primitives, icons, ui, router, press, editor, cli)'],
        ['UI Library', '84 components + Theme Builder'],
        ['Primitives', '45 unstyled accessible behaviors'],
        ['Icons', '304 UI icons (18 sets) + 32 brand logos'],
        ['CSS Engine', '62 classes · safe by default'],
        ['Router Core', '5.3 kB core · type-safe'],
        ['Press Docs', 'Markdown sites · 3.3 kB runtime JS'],
        ['Shell', 'bsh 1.0 (BrishOS in-house shell)'],
      ];
      pane = `
        <div class="os-about-hero">
          <span class="os-about-mark">${APP_MARKS.brishAbout}</span>
          <h2 class="os-about-title">BrishStack Desktop</h2>
          <p class="os-about-sub">MIT Licensed · Zero Cookies &amp; Trackers</p>
        </div>
        <p class="os-label">Verified Ecosystem Specifications</p>
        <div class="os-group">
          ${specs.map(([k, v]) => `<div class="os-row"><span class="os-row-title">${k}</span><span class="os-val-text">${v}</span></div>`).join('')}
        </div>
        <div class="os-group">
          <div class="os-row">
            <span class="os-row-title">Documentation &amp; Status</span>
            <div class="os-row-actions">
              <a class="w-btn" href="${__DOCS}/start/">Start Guide</a>
              <a class="w-btn w-btn-primary" href="${__DOCS}/project/">Project Status ${ICONS['external-link'].replace('width="22" height="22"', 'width="12" height="12"')}</a>
            </div>
          </div>
        </div>`;
    }

    main.innerHTML = pane;

    const syncMiniPreview = () => {
      const md = main.querySelector('#osMiniDock');
      if (!md) return;
      md.style.setProperty('--pv-sz', Math.round(state.dockSize * 0.48) + 'px');
      md.style.setProperty('--pv-mag', (1 + (state.dockScale - 1) * 0.7).toFixed(2));
      md.classList.toggle('autohide', state.dockAutoHide);
      md.classList.toggle('no-dots', !state.dockShowDots);
      const mid = md.children[1];
      if (mid) mid.classList.toggle('mag', state.dockMag);
    };

    main.querySelectorAll('[data-os-theme]').forEach((b) => {
      b.onclick = () => { applyTheme(b.dataset.osTheme); renderSettingsPane(body); };
    });
    main.querySelectorAll('[data-os-accent]').forEach((b) => {
      b.onclick = () => {
        state.accent = b.dataset.osAccent;
        document.documentElement.style.setProperty('--os-accent', state.accent);
        renderSettingsPane(body);
      };
    });
    main.querySelectorAll('[data-corner]').forEach((b) => {
      b.onclick = () => { applyCornerStyle(b.dataset.corner); renderSettingsPane(body); };
    });
    const liveDrops = main.querySelector('#wLiveDrops');
    if (liveDrops) syncDropsInto(liveDrops);
    const rainSw = main.querySelector('#osRainSw');
    if (rainSw) rainSw.onclick = () => setRainActive(state.paused);
    const stormSw = main.querySelector('#osStormSw');
    if (stormSw) stormSw.onclick = () => setStorm(!state.storm);
    const cloudSw = main.querySelector('#osCloudSw');
    if (cloudSw) cloudSw.onclick = () => {
      state.cloudCards = !state.cloudCards;
      if (!state.cloudCards) hideCard();
      cloudSw.setAttribute('aria-checked', String(state.cloudCards));
    };
    main.querySelector('#osWaveBtn')?.addEventListener('click', () => waveAcross(820, 15));
    main.querySelector('#osFillBtn')?.addEventListener('click', () => { fillSweep(1150); toast('Filling BRISHSTACK...'); });
    main.querySelector('#osSplashBtn')?.addEventListener('click', () => pourAt(0.5, 0.22, 260));
    const magSw = main.querySelector('#osMagSw');
    if (magSw) magSw.onclick = () => {
      state.dockMag = !state.dockMag;
      if (!state.dockMag) resetDockMag();
      magSw.setAttribute('aria-checked', String(state.dockMag));
      const sc = main.querySelector('#osDockScale');
      if (sc) sc.disabled = !state.dockMag;
      syncMiniPreview();
    };
    const dockSize = main.querySelector('#osDockSize');
    if (dockSize) dockSize.oninput = (e) => {
      setDockSize(Number(e.target.value));
      dockSize.style.setProperty('--pct', sliderPct(state.dockSize, 40, 58));
      main.querySelector('#osDockSizeVal').textContent = state.dockSize + 'px';
      syncMiniPreview();
    };
    const dockScale = main.querySelector('#osDockScale');
    if (dockScale) dockScale.oninput = (e) => {
      state.dockScale = Number(e.target.value);
      dockScale.style.setProperty('--pct', sliderPct(state.dockScale, 1.15, 1.65));
      main.querySelector('#osDockScaleVal').textContent = state.dockScale.toFixed(2) + '×';
      syncMiniPreview();
    };
    const autoHideSw = main.querySelector('#osAutoHideSw');
    if (autoHideSw) autoHideSw.onclick = () => {
      setDockAutoHide(!state.dockAutoHide);
      autoHideSw.setAttribute('aria-checked', String(state.dockAutoHide));
      syncMiniPreview();
    };
    const dotsSw = main.querySelector('#osDotsSw');
    if (dotsSw) dotsSw.onclick = () => {
      state.dockShowDots = !state.dockShowDots;
      dock.classList.toggle('hide-dots', !state.dockShowDots);
      dotsSw.setAttribute('aria-checked', String(state.dockShowDots));
      syncMiniPreview();
    };
    const blur = main.querySelector('#osBlur');
    if (blur) blur.oninput = (e) => {
      state.winBlur = Number(e.target.value);
      blur.style.setProperty('--pct', sliderPct(state.winBlur, 14, 44));
      document.documentElement.style.setProperty('--win-blur', state.winBlur + 'px');
      main.querySelector('#osBlurVal').textContent = state.winBlur + 'px';
    };
    main.querySelectorAll('[data-win-shadow]').forEach((b) => {
      b.onclick = () => {
        state.winShadow = b.dataset.winShadow;
        document.documentElement.dataset.winShadow = state.winShadow;
        main.querySelectorAll('[data-win-shadow]').forEach((x) => x.classList.toggle('on', x === b));
      };
    });
    main.querySelectorAll('[data-genie-ms]').forEach((b) => {
      b.onclick = () => {
        state.genieMs = Number(b.dataset.genieMs);
        main.querySelectorAll('[data-genie-ms]').forEach((x) => x.classList.toggle('on', x === b));
      };
    });
    main.querySelector('#osTestGenie')?.addEventListener('click', () => {
      minimizeWindow('settings');
      setTimeout(() => restoreWindow('settings'), (state.reduceMotion ? 160 : state.genieMs) + 320);
    });
    main.querySelector('#osResetBtn')?.addEventListener('click', () => { resetDesktopDefaults(); renderSettingsPane(body); });
    main.querySelectorAll('[data-os-pm]').forEach((b) => {
      b.onclick = () => {
        state.pm = Number(b.dataset.osPm);
        renderSettingsPane(body);
        // An open window shows the commands of the new one too.
        updatePackagesPane(wins.get('packages')?.el ?? body);
      };
    });
    const bshFont = main.querySelector('#osBshFont');
    if (bshFont) bshFont.oninput = (e) => {
      state.bshFontSize = Number(e.target.value);
      bshFont.style.setProperty('--pct', sliderPct(state.bshFontSize, 11, 16));
      document.documentElement.style.setProperty('--bsh-font-size', state.bshFontSize + 'px');
      main.querySelector('#osBshFontVal').textContent = state.bshFontSize + 'px';
    };
    const gitSw = main.querySelector('#osGitSw');
    if (gitSw) gitSw.onclick = () => {
      state.bshShowGit = !state.bshShowGit;
      gitSw.setAttribute('aria-checked', String(state.bshShowGit));
      bshRefreshPromptFn?.();
    };
    main.querySelector('#osOpenBsh')?.addEventListener('click', () => openWindow('cli'));
    const userInput = main.querySelector('#osTermUser');
    if (userInput) userInput.onchange = (e) => {
      const ok = sanitizeUsername(e.target.value);
      if (!ok) {
        toast('Invalid or reserved username');
        e.target.value = state.termUser;
        return;
      }
      setVisitorUser(ok);
      renderSettingsPane(body);
    };
    main.querySelector('#osRandUser')?.addEventListener('click', () => {
      setVisitorUser(randomVisitorName());
      renderSettingsPane(body);
    });
    const motionSw = main.querySelector('#osMotionSw');
    if (motionSw) motionSw.onclick = () => {
      state.reduceMotion = !state.reduceMotion;
      applyAccessibility();
      motionSw.setAttribute('aria-checked', String(state.reduceMotion));
    };
    const transSw = main.querySelector('#osTransSw');
    if (transSw) transSw.onclick = () => {
      state.reduceTransparency = !state.reduceTransparency;
      applyAccessibility();
      transSw.setAttribute('aria-checked', String(state.reduceTransparency));
    };
    const contrastSw = main.querySelector('#osContrastSw');
    if (contrastSw) contrastSw.onclick = () => {
      state.highContrast = !state.highContrast;
      applyAccessibility();
      contrastSw.setAttribute('aria-checked', String(state.highContrast));
    };
    main.querySelectorAll('[data-ui-scale]').forEach((b) => {
      b.onclick = () => { state.uiScale = b.dataset.uiScale; applyAccessibility(); renderSettingsPane(body); };
    });
    const slashSw = main.querySelector('#osSlashSw');
    if (slashSw) slashSw.onclick = () => {
      state.slashShortcut = !state.slashShortcut;
      slashSw.setAttribute('aria-checked', String(state.slashShortcut));
    };
  }

  // ---------------- Full-Fledged Icon Finder (336 real icons) ----------------
  function iconMarkup(item, size, style, strokeW, color) {
    const isFill = style === 'fill';
    const attrs = isFill && item.fm
      ? `width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke-linecap="round" stroke-linejoin="round"`
      : `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" ${attrs} style="color:${color}">${isFill ? item.f : item.s}</svg>`;
  }
  function iconRawSvg(item) {
    const isFill = state.ifStyle === 'fill';
    const attrs = isFill && item.fm
      ? `viewBox="0 0 24 24" width="${state.ifSize}" height="${state.ifSize}" fill="currentColor" stroke-linecap="round" stroke-linejoin="round"`
      : `viewBox="0 0 24 24" width="${state.ifSize}" height="${state.ifSize}" fill="none" stroke="currentColor" stroke-width="${state.ifStroke}" stroke-linecap="round" stroke-linejoin="round"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${isFill ? item.f : item.s}</svg>`;
  }
  function iconSnippet(item) {
    const comp = toPascal(item.name);
    const props = [];
    if (state.ifStyle === 'fill') props.push('variant="fill"');
    if (state.ifSize !== 24) props.push(`size={${state.ifSize}}`);
    if (state.ifStyle === 'stroke' && state.ifStroke !== 1.75) props.push(`strokeWidth={${state.ifStroke}}`);
    if (state.ifCodeTab === 'jsx') return `<${comp}${props.length ? ' ' + props.join(' ') : ''} />`;
    if (state.ifCodeTab === 'import') return `import { ${comp} } from '@brishstack/icons/jsx';`;
    if (state.ifCodeTab === 'svg') return iconRawSvg(item);
    return `npx bstack icons ${item.name}`;
  }

  let catalogPromise = null;
  function ensureCatalog() {
    if (state.catalog) return Promise.resolve(state.catalog);
    if (!catalogPromise) {
      catalogPromise = fetch('/assets/icons-catalog.json')
        .then((r) => r.json())
        .then((data) => { state.catalog = data; return data; });
    }
    return catalogPromise;
  }

  function renderIconFinder(body) {
    body.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:var(--color-quiet);font:600 .8rem ui-monospace,Menlo,monospace">Loading 336 icons…</div>';
    ensureCatalog().then((cat) => {
      const total = cat.icons.length;
      body.innerHTML = `
        <div class="if-shell">
          <aside class="if-cats" id="ifCats" aria-label="Icon categories">
            <div class="os-profile">
              <span class="os-profile-badge">${APP_MARKS.icons}</span>
              <span class="os-profile-info">
                <span class="os-profile-name">Icon Finder</span>
                <span class="os-profile-sub">${total} icons · ${cat.categories.length} sets</span>
              </span>
            </div>
            <div class="os-search-wrap">
              ${ICONS.search}
              <input type="search" class="os-search" id="ifSearch" placeholder="Search ${total} icons…" value="${escHtml(state.ifQuery)}" aria-label="Search icons">
            </div>
            <div class="if-cat-list">
              <button type="button" class="if-cat ${state.ifCat === 'All' ? 'on' : ''}" data-if-cat="All"><span>All Icons</span><span class="if-cat-cnt">${total}</span></button>
              ${cat.categories.map((c) => `<button type="button" class="if-cat ${state.ifCat === c.name ? 'on' : ''}" data-if-cat="${escHtml(c.name)}"><span>${escHtml(c.name)}</span><span class="if-cat-cnt">${c.count}</span></button>`).join('')}
            </div>
          </aside>
          <div class="if-center">
            <div class="if-toolbar">
              <div class="if-row-opts">
                <div class="os-seg">
                  <button type="button" class="${state.ifStyle === 'stroke' ? 'on' : ''}" data-if-style="stroke">Stroke</button>
                  <button type="button" class="${state.ifStyle === 'fill' ? 'on' : ''}" data-if-style="fill">Fill</button>
                </div>
                <label class="if-opt">Size <input type="range" class="os-slider" style="width:4.4rem;--pct:${sliderPct(state.ifSize, 16, 36)}" id="ifSize" min="16" max="36" step="1" value="${state.ifSize}"><span class="os-val" style="min-width:2rem" id="ifSizeVal">${state.ifSize}px</span></label>
                <label class="if-opt">Stroke <input type="range" class="os-slider" style="width:4rem;--pct:${sliderPct(state.ifStroke, 1.25, 2.5)}" id="ifStroke" min="1.25" max="2.5" step="0.25" value="${state.ifStroke}" ${state.ifStyle === 'fill' ? 'disabled' : ''}><span class="os-val" style="min-width:1.95rem" id="ifStrokeVal">${state.ifStroke}</span></label>
              </div>
              <div class="if-row-opts">
                <span style="font-size:.66rem">Color</span>
                <div class="if-colors" style="margin-left:0">
                  ${ICON_COLORS.map(([n, c]) => `<button type="button" class="if-cbtn ${state.ifColor === c ? 'on' : ''}" style="--c:${c === 'currentColor' ? '#64748b' : c}" data-if-color="${c}" aria-label="${n}"></button>`).join('')}
                </div>
                <span class="if-count" id="ifCount">${total} icons</span>
              </div>
            </div>
            <div class="if-grid" id="ifGrid"></div>
          </div>
          <aside class="if-inspector" id="ifInspector"></aside>
          <div class="mac-sb-backdrop" data-sb-close aria-hidden="true"></div>
        </div>`;

      const updateInspector = () => {
        const insp = body.querySelector('#ifInspector');
        const item = cat.icons.find((x) => x.name === state.ifSelected) || cat.icons[0];
        if (!item) return;
        const snippet = iconSnippet(item);
        insp.innerHTML = `
          <div class="if-preview">${iconMarkup(item, Math.max(40, state.ifSize * 1.8), state.ifStyle, state.ifStroke, state.ifColor)}</div>
          <div>
            <div class="if-meta-name">${escHtml(item.name)}</div>
            <div class="if-meta-sub">${toPascal(item.name)} · ${escHtml(item.cat)}</div>
          </div>
          <div class="os-seg" style="width:100%;display:grid;grid-template-columns:repeat(4,1fr)">
            ${['jsx', 'import', 'svg', 'cli'].map((t) => `<button type="button" class="${state.ifCodeTab === t ? 'on' : ''}" data-if-tab="${t}">${t.toUpperCase()}</button>`).join('')}
          </div>
          <pre class="if-code-box">${escHtml(snippet)}</pre>
          <div class="if-actions">
            <button type="button" class="w-btn w-btn-primary" id="ifCopyBtn">${ICONS.copy.replace('width="22" height="22"', 'width="12" height="12"')} Copy</button>
            <button type="button" class="w-btn" id="ifDlBtn">${ICONS.download.replace('width="22" height="22"', 'width="12" height="12"')} .svg</button>
          </div>
          <a class="w-btn" style="margin-top:auto" href="${__URLS.icons}">Icons Docs ${ICONS['external-link'].replace('width="22" height="22"', 'width="12" height="12"')}</a>`;
        insp.querySelectorAll('[data-if-tab]').forEach((b) => {
          b.onclick = () => { state.ifCodeTab = b.dataset.ifTab; updateInspector(); };
        });
        insp.querySelector('#ifCopyBtn').onclick = () => {
          navigator.clipboard?.writeText(snippet).catch(() => {});
          toast(`Copied ${state.ifCodeTab.toUpperCase()} for ${item.name}`);
        };
        insp.querySelector('#ifDlBtn').onclick = () => {
          const blob = new Blob([iconRawSvg(item)], { type: 'image/svg+xml' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${item.name}.svg`;
          a.click();
          URL.revokeObjectURL(url);
          toast(`Downloaded ${item.name}.svg`);
        };
      };

      const updateGrid = () => {
        const q = state.ifQuery.trim().toLowerCase();
        const filtered = cat.icons.filter((it) => {
          if (state.ifCat !== 'All' && it.cat !== state.ifCat) return false;
          if (!q) return true;
          return has(q, it.name, it.cat, toPascal(it.name));
        });
        body.querySelector('#ifCount').textContent = `${filtered.length} icon${filtered.length === 1 ? '' : 's'}`;
        const grid = body.querySelector('#ifGrid');
        if (!filtered.length) {
          grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--color-quiet)">No matching icons</div>';
          return;
        }
        grid.innerHTML = filtered.map((it) => `
          <button type="button" class="if-tile ${it.name === state.ifSelected ? 'on' : ''}" data-if-pick="${it.name}" title="${escHtml(it.name)} (${escHtml(it.cat)})">
            ${iconMarkup(it, state.ifSize, state.ifStyle, state.ifStroke, state.ifColor)}
            <span>${escHtml(it.name)}</span>
          </button>
        `).join('');
        grid.querySelectorAll('[data-if-pick]').forEach((b) => {
          b.onclick = () => {
            state.ifSelected = b.dataset.ifPick;
            grid.querySelectorAll('.if-tile').forEach((t) => t.classList.toggle('on', t.dataset.ifPick === state.ifSelected));
            updateInspector();
          };
        });
      };

      body.querySelectorAll('[data-if-cat]').forEach((b) => {
        b.onclick = () => {
          state.ifCat = b.dataset.ifCat;
          body.querySelectorAll('[data-if-cat]').forEach((x) => x.classList.toggle('on', x === b));
          updateGrid();
        };
      });
      body.querySelector('#ifSearch').oninput = (e) => {
        state.ifQuery = e.target.value;
        updateGrid();
      };
      body.querySelectorAll('[data-if-style]').forEach((b) => {
        b.onclick = () => {
          state.ifStyle = b.dataset.ifStyle;
          body.querySelectorAll('[data-if-style]').forEach((x) => x.classList.toggle('on', x === b));
          body.querySelector('#ifStroke').disabled = state.ifStyle === 'fill';
          updateGrid();
          updateInspector();
        };
      });
      body.querySelector('#ifSize').oninput = (e) => {
        state.ifSize = Number(e.target.value);
        e.target.style.setProperty('--pct', sliderPct(state.ifSize, 16, 36));
        body.querySelector('#ifSizeVal').textContent = state.ifSize + 'px';
        updateGrid();
        updateInspector();
      };
      body.querySelector('#ifStroke').oninput = (e) => {
        state.ifStroke = Number(e.target.value);
        e.target.style.setProperty('--pct', sliderPct(state.ifStroke, 1.25, 2.5));
        body.querySelector('#ifStrokeVal').textContent = state.ifStroke;
        updateGrid();
        updateInspector();
      };
      body.querySelectorAll('[data-if-color]').forEach((b) => {
        b.onclick = () => {
          state.ifColor = b.dataset.ifColor;
          body.querySelectorAll('[data-if-color]').forEach((x) => x.classList.toggle('on', x === b));
          updateGrid();
          updateInspector();
        };
      });

      updateGrid();
      updateInspector();
    }).catch(() => {
      body.innerHTML = '<div style="padding:2rem;color:var(--color-quiet)">Failed to load /icons-catalog.json</div>';
    });
  }

  // ---------------- Native bsh Terminal (@brishstack Visitor Sandbox + Oh-My-Zsh Ligatures) ----------------
  const BSH_BUILTINS = [
    'help', 'clear', 'ls', 'll', 'la', 'cd', 'pwd', 'cat', 'mkdir', 'touch', 'rm', 'echo',
    'grep', 'head', 'tail', 'wc', 'sort', 'uniq', 'env', 'export', 'unset',
    'alias', 'unalias', 'history', 'which', 'whoami', 'uname', 'true', 'false', 'exit',
    'settings', 'sysconfig', 'bsh', 'bstack', 'brishstack',
  ];
  const BSTACK_SUBS = ['create', 'add', 'dev', 'doctor', 'upgrade', 'icons', 'theme', 'info', '--help', '--version'];
  const PROTECTED_ENV = new Set(['SHELL', 'HOST', 'PATH', 'USER', 'HOME', 'TERM']);
  const BLOCKED_SYS_CMDS = new Set(['sudo', 'su', 'chmod', 'chown', 'shutdown', 'reboot', 'poweroff', 'kill', 'mount', 'umount', 'useradd', 'passwd', 'fsck', 'dd']);
  let bshExecFn = null;
  let bshRefreshPromptFn = null;
  let bshRenameUserFn = null;

  function setVisitorUser(nextUser) {
    const clean = sanitizeUsername(nextUser);
    if (!clean) return false;
    const oldUser = state.termUser;
    state.termUser = clean;
    bshRenameUserFn?.(oldUser, clean);
    bshRefreshPromptFn?.();
    return true;
  }

  function renderTerminal(body) {
    body.innerHTML = '<div class="bsh-screen" id="bshScreen" lang="en" tabindex="0"><div id="bshScroll"></div><div class="bsh-prompt-row" id="bshPromptRow"><span class="bsh-ps1" id="bshPs1"></span><input type="text" class="bsh-input" id="bshInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="bsh command input"></div></div>';
    const screen = body.querySelector('#bshScreen');
    const scroll = body.querySelector('#bshScroll');
    const ps1El = body.querySelector('#bshPs1');
    const input = body.querySelector('#bshInput');

    const bshEnv = {
      SHELL: '/bin/bsh',
      HOST: 'brishstack',
      USER: state.termUser,
      HOME: '/home/' + state.termUser,
      PATH: '/bin:/usr/local/bin',
      TERM: 'brish-vt100',
    };
    const bshAliases = { ll: 'ls -la', la: 'ls -la' };
    let cwd = bshEnv.HOME + '/my-app';
    let lastStatus = 0;

    // Read-only system tree + writable visitor workspace under /home/<visitor>
    const vfsDirs = new Set(['/', '/bin', '/etc', '/sys', '/brishstack', '/home', bshEnv.HOME, bshEnv.HOME + '/my-app', bshEnv.HOME + '/my-app/src']);
    const vfsFiles = {
      '/etc/os-release': 'NAME="BrishStack"\nVERSION="1.0"\nSHELL="/bin/bsh"\nMODE="visitor-sandbox"\n',
      [bshEnv.HOME + '/my-app/.bshrc']: '# BrishStack visitor bsh profile\n# System variables are read-only\nalias ll=ls\n',
      [bshEnv.HOME + '/my-app/package.json']: '{\n  "name": "my-app",\n  "private": true,\n  "type": "module",\n  "scripts": {\n    "dev": "bstack dev",\n    "build": "vite build"\n  },\n  "dependencies": {\n    "@brishstack/ui": "^0.1.0",\n    "@brishstack/router": "^0.1.0"\n  },\n  "devDependencies": {\n    "@brishstack/cli": "^0.1.0",\n    "@brishstack/compiler": "^0.1.0",\n    "vite": "^8.0.0"\n  }\n}\n',
      [bshEnv.HOME + '/my-app/vite.config.ts']: "import brishstack from '@brishstack/compiler/vite';\nimport { brishstackCss } from '@brishstack/css/vite';\nimport { defineConfig } from 'vite';\n\nexport default defineConfig({ plugins: [brishstackCss(), brishstack()] });\n",
      [bshEnv.HOME + '/my-app/index.html']: '<!doctype html>\n<html>\n  <head><title>my-app</title></head>\n  <body><div id="app"></div><script type="module" src="/src/main.tsx"><' + '/script></body>\n</html>\n',
      [bshEnv.HOME + '/my-app/README.md']: "# my-app\n\nBuilt with BrishStack.\nRun 'bstack dev' to start the interactive Dev Hub.\n",
      [bshEnv.HOME + '/my-app/src/main.tsx']: "import { render } from '@brishstack/web';\nimport './app.css';\nimport { App } from './app.js';\n\nrender(() => <App />, document.getElementById('app')!);\n",
      [bshEnv.HOME + '/my-app/src/app.css']: '@import "@brishstack/css";\n@import "@brishstack/ui/theme.css";\n',
      [bshEnv.HOME + '/my-app/src/app.tsx']: "import { signal } from '@brishstack/js';\nimport { Button } from '@brishstack/ui/button';\n\nexport function App() {\n  const [cups, setCups] = signal(0);\n  return <Button onClick={() => setCups(cups() + 1)}>Cups: {cups()}</Button>;\n}\n",
    };

    const isWritable = (p) => p === bshEnv.HOME || p.startsWith(bshEnv.HOME + '/');
    const shortCwd = () => cwd.startsWith(bshEnv.HOME) ? '~' + cwd.slice(bshEnv.HOME.length) || '~' : cwd;
    const syncTitle = () => {
      const t = wins.get('cli')?.el.querySelector('.mac-title');
      if (t) t.textContent = 'bsh — ' + bshEnv.USER + '@brishstack: ' + shortCwd();
    };
    const buildPromptHtml = () => {
      if (state.bshRawDev) {
        return '<span class="bsh-seg bsh-seg-raw">' + APP_MARKS.brishSm + ' bstack dev</span><span class="t-muted" style="font-size:11.5px">o·a·t·i·d·c·r·q</span><span class="bsh-chev">❯</span>';
      }
      const userSeg = '<span class="bsh-seg bsh-seg-u">' + ICONS.userLig + ' ' + escHtml(bshEnv.USER) + '@brishstack</span>';
      const dirSeg = '<span class="bsh-seg bsh-seg-d">' + ICONS.folderLig + ' ' + escHtml(shortCwd()) + '</span>';
      const gitSeg = state.bshShowGit ? '<span class="bsh-seg bsh-seg-g">' + ICONS.branchLig + ' dev</span>' : '';
      const rcSeg = lastStatus !== 0 ? '<span class="bsh-seg bsh-seg-rc">' + ICONS.alertLig + ' ' + lastStatus + '</span>' : '';
      return userSeg + dirSeg + gitSeg + rcSeg + '<span class="bsh-chev">❯</span>';
    };
    const updatePrompt = () => {
      ps1El.innerHTML = buildPromptHtml();
      syncTitle();
    };
    const renameUser = (oldU, newU) => {
      const oldHome = '/home/' + oldU;
      const newHome = '/home/' + newU;
      bshEnv.USER = newU;
      bshEnv.HOME = newHome;
      const nextDirs = new Set();
      for (const d of vfsDirs) {
        nextDirs.add(d === oldHome || d.startsWith(oldHome + '/') ? newHome + d.slice(oldHome.length) : d);
      }
      vfsDirs.clear();
      for (const d of nextDirs) vfsDirs.add(d);
      for (const k of Object.keys(vfsFiles)) {
        if (k.startsWith(oldHome + '/')) {
          vfsFiles[newHome + k.slice(oldHome.length)] = vfsFiles[k];
          delete vfsFiles[k];
        }
      }
      if (cwd === oldHome || cwd.startsWith(oldHome + '/')) cwd = newHome + cwd.slice(oldHome.length);
    };
    const appendLine = (html) => {
      const div = document.createElement('div');
      div.className = 'bsh-line';
      div.innerHTML = html;
      scroll.appendChild(div);
      screen.scrollTop = screen.scrollHeight;
    };
    const appendEcho = (raw) => {
      const div = document.createElement('div');
      div.className = 'bsh-echo-row';
      div.innerHTML = '<span class="bsh-ps1">' + buildPromptHtml() + '</span><span>' + escHtml(raw) + '</span>';
      scroll.appendChild(div);
      screen.scrollTop = screen.scrollHeight;
    };
    const appendText = (text) => {
      if (!text) return;
      const lines = text.replace(/\n$/, '').split('\n');
      for (const l of lines) appendLine(escHtml(l));
    };

    const normPath = (p) => {
      let full = p;
      if (!p || p === '~') return bshEnv.HOME;
      if (p.startsWith('~/')) full = bshEnv.HOME + p.slice(1);
      else if (!p.startsWith('/')) full = cwd + '/' + p;
      const parts = [];
      for (const seg of full.split('/')) {
        if (!seg || seg === '.') continue;
        if (seg === '..') parts.pop();
        else parts.push(seg);
      }
      return '/' + parts.join('/');
    };
    const listDir = (dir) => {
      const prefix = dir === '/' ? '/' : dir + '/';
      const out = new Map();
      for (const d of vfsDirs) {
        if (d.startsWith(prefix) && d !== dir) {
          const rest = d.slice(prefix.length);
          const name = rest.split('/')[0];
          if (name) out.set(name, 'dir');
        }
      }
      for (const f of Object.keys(vfsFiles)) {
        if (f.startsWith(prefix)) {
          const rest = f.slice(prefix.length);
          if (!rest.includes('/')) out.set(rest, 'file');
        }
      }
      return [...out.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    };

    // Safe char-loop variable expansion ($VAR, ${VAR}, $?)
    const expandVars = (str) => {
      let res = '';
      for (let i = 0; i < str.length; i++) {
        if (str[i] === '$') {
          if (str[i + 1] === '?') { res += String(lastStatus); i++; continue; }
          if (str[i + 1] === '{') {
            const end = str.indexOf('}', i + 2);
            if (end !== -1) {
              const k = str.slice(i + 2, end);
              res += k === 'PWD' ? cwd : (bshEnv[k] ?? '');
              i = end;
              continue;
            }
          }
          let j = i + 1;
          while (j < str.length && /[A-Za-z0-9_]/.test(str[j])) j++;
          if (j > i + 1) {
            const k = str.slice(i + 1, j);
            res += k === 'PWD' ? cwd : (bshEnv[k] ?? '');
            i = j - 1;
            continue;
          }
        }
        res += str[i];
      }
      return res;
    };

    // Safe tokenizer supporting quotes, escapes, ;, &&, ||, and |
    const tokenize = (line) => {
      const tokens = [];
      let buf = '';
      let hasTok = false;
      let q = '';
      const push = () => { if (hasTok) { tokens.push(buf); buf = ''; hasTok = false; } };
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (q) {
          if (ch === q) q = '';
          else if (q === '"' && ch === '\\' && i + 1 < line.length) buf += line[++i];
          else if (q === '"' && ch === '$') {
            let j = i + 1;
            if (line[j] === '?') { buf += String(lastStatus); i++; }
            else {
              while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
              if (j > i + 1) { const k = line.slice(i + 1, j); buf += k === 'PWD' ? cwd : (bshEnv[k] ?? ''); i = j - 1; }
              else buf += ch;
            }
          } else buf += ch;
          continue;
        }
        if (ch === '\\' && i + 1 < line.length) { buf += line[++i]; hasTok = true; continue; }
        if (ch === "'" || ch === '"') { q = ch; hasTok = true; continue; }
        if (ch === ' ' || ch === '\t') { push(); continue; }
        if (ch === ';') { push(); tokens.push(';'); continue; }
        if (ch === '&' && line[i + 1] === '&') { push(); tokens.push('&&'); i++; continue; }
        if (ch === '|' && line[i + 1] === '|') { push(); tokens.push('||'); i++; continue; }
        if (ch === '|') { push(); tokens.push('|'); continue; }
        buf += ch;
        hasTok = true;
      }
      push();
      return tokens;
    };

    const runSingle = (rawArgs, stdinText) => {
      if (!rawArgs.length) return { out: '', err: '', rc: 0, html: '' };
      let args = rawArgs.map((a) => expandVars(a));
      // Alias expansion on first token
      if (bshAliases[args[0]]) {
        const expanded = tokenize(bshAliases[args[0]]);
        args = [...expanded, ...args.slice(1)];
      }
      const cmd = args[0];
      const rest = args.slice(1);
      const joinRest = rest.join(' ');

      if (BLOCKED_SYS_CMDS.has(cmd)) {
        return { out: '', err: 'bsh: ' + cmd + ': permission denied — visitor accounts cannot modify brishstack system\n', rc: 126 };
      }
      if (cmd === 'clear') { scroll.innerHTML = ''; return { out: '', err: '', rc: 0, clear: true }; }
      if (cmd === 'true') return { out: '', err: '', rc: 0 };
      if (cmd === 'false') return { out: '', err: '', rc: 1 };
      if (cmd === 'exit') { closeWindow('cli'); return { out: '', err: '', rc: 0 }; }
      if (cmd === 'whoami') return { out: bshEnv.USER + '\n', err: '', rc: 0 };
      if (cmd === 'pwd') return { out: cwd + '\n', err: '', rc: 0 };
      if (cmd === 'uname') return { out: rest.includes('-a') ? 'BrishStack 1.0 brishstack bsh-1.0 brish-vt100\n' : 'BrishStack\n', err: '', rc: 0 };
      if (cmd === 'settings' || cmd === 'sysconfig') {
        state.settingsTab = 'appearance';
        openWindow('settings');
        const sw = wins.get('settings');
        if (sw) renderSettings(sw.el.querySelector('.mac-win-body'));
        return { out: '', err: '', rc: 0, html: '<span class="t-cyan">◆</span>  Opened System Settings.' };
      }
      if (cmd === 'bsh' && (rest[0] === '--version' || rest[0] === '-v')) return { out: 'bsh 1.0 (brishstack visitor sandbox)\n', err: '', rc: 0 };
      if (cmd === 'echo') return { out: joinRest + '\n', err: '', rc: 0 };
      if (cmd === 'env') return { out: Object.entries(bshEnv).map(([k, v]) => k + '=' + v).join('\n') + '\n', err: '', rc: 0 };
      if (cmd === 'export') {
        for (const pair of rest) {
          const eq = pair.indexOf('=');
          if (eq <= 0) continue;
          const k = pair.slice(0, eq);
          if (PROTECTED_ENV.has(k)) {
            const hint = k === 'USER' ? ' (configure in System Settings → Shell & Terminal)' : '';
            return { out: '', err: "bsh: permission denied: '" + k + "' is system-managed (visitor sandbox)" + hint + '\n', rc: 126 };
          }
          bshEnv[k] = pair.slice(eq + 1);
        }
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'unset') {
        for (const k of rest) {
          if (PROTECTED_ENV.has(k)) {
            return { out: '', err: "bsh: permission denied: '" + k + "' is system-managed (visitor sandbox)\n", rc: 126 };
          }
          delete bshEnv[k];
        }
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'alias') {
        if (!rest.length) return { out: Object.entries(bshAliases).map(([k, v]) => "alias " + k + "='" + v + "'").join('\n') + '\n', err: '', rc: 0 };
        for (const pair of rest) {
          const eq = pair.indexOf('=');
          if (eq > 0) bshAliases[pair.slice(0, eq)] = pair.slice(eq + 1);
        }
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'unalias') { for (const k of rest) delete bshAliases[k]; return { out: '', err: '', rc: 0 }; }
      if (cmd === 'history') return { out: state.termHistory.slice().reverse().map((c, i) => String(i + 1).padStart(4) + '  ' + c).join('\n') + '\n', err: '', rc: 0 };
      if (cmd === 'which') {
        const t = rest[0] || '';
        if (bshAliases[t]) return { out: t + ': aliased to ' + bshAliases[t] + '\n', err: '', rc: 0 };
        if (BSH_BUILTINS.includes(t)) return { out: '/bin/' + t + '\n', err: '', rc: 0 };
        return { out: '', err: t + ' not found\n', rc: 1 };
      }
      if (cmd === 'cd') {
        const target = normPath(rest[0] || '~');
        if (!vfsDirs.has(target)) return { out: '', err: 'cd: no such directory: ' + (rest[0] || '~') + '\n', rc: 1 };
        cwd = target;
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'ls') {
        const flags = rest.filter((a) => a.startsWith('-')).join('');
        const showAll = flags.includes('a');
        const longFmt = flags.includes('l');
        const targetArg = rest.find((a) => !a.startsWith('-'));
        const dir = targetArg ? normPath(targetArg) : cwd;
        if (!vfsDirs.has(dir)) return { out: '', err: 'ls: cannot access ' + (targetArg || dir) + ': No such file or directory\n', rc: 1 };
        const entries = listDir(dir).filter(([n]) => showAll || !n.startsWith('.'));
        if (longFmt) {
          const rows = entries.map(([n, t]) => {
            const p = dir + '/' + n;
            const sz = t === 'dir' ? 4096 : (vfsFiles[p]?.length || 0);
            return (t === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--') + '  1 ' + (isWritable(p) ? bshEnv.USER.padEnd(8) : 'root    ') + ' brish  ' + String(sz).padStart(5) + '  ' + (t === 'dir' ? n + '/' : n);
          });
          return { out: rows.join('\n') + (rows.length ? '\n' : ''), err: '', rc: 0 };
        }
        return { out: entries.map(([n, t]) => t === 'dir' ? n + '/' : n).join('\n') + (entries.length ? '\n' : ''), err: '', rc: 0, lsColors: entries };
      }
      if (cmd === 'cat') {
        if (!rest.length) return { out: stdinText || '', err: '', rc: 0 };
        const outParts = [];
        for (const f of rest) {
          const p = normPath(f);
          if (!(p in vfsFiles)) return { out: '', err: 'cat: ' + f + ': No such file\n', rc: 1 };
          outParts.push(vfsFiles[p]);
        }
        return { out: outParts.join(''), err: '', rc: 0 };
      }
      if (cmd === 'mkdir') {
        if (!rest.length) return { out: '', err: 'mkdir: missing operand\n', rc: 1 };
        for (const d of rest) {
          const p = normPath(d);
          if (!isWritable(p)) return { out: '', err: 'bsh: mkdir: ' + d + ': Read-only system filesystem\n', rc: 126 };
          vfsDirs.add(p);
        }
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'touch') {
        if (!rest.length) return { out: '', err: 'touch: missing file operand\n', rc: 1 };
        for (const f of rest) {
          const p = normPath(f);
          if (!isWritable(p)) return { out: '', err: 'bsh: touch: ' + f + ': Read-only system filesystem\n', rc: 126 };
          if (!(p in vfsFiles)) vfsFiles[p] = '';
        }
        return { out: '', err: '', rc: 0 };
      }
      if (cmd === 'rm') {
        const targets = rest.filter((a) => !a.startsWith('-'));
        if (!targets.length) return { out: '', err: 'rm: missing operand\n', rc: 1 };
        for (const t of targets) {
          const p = normPath(t);
          if (!isWritable(p) || p === bshEnv.HOME) return { out: '', err: 'bsh: rm: ' + t + ': Read-only system filesystem\n', rc: 126 };
          if (p in vfsFiles) delete vfsFiles[p];
          else if (vfsDirs.has(p)) {
            for (const fk of Object.keys(vfsFiles)) if (fk.startsWith(p + '/')) delete vfsFiles[fk];
            for (const dk of [...vfsDirs]) if (dk === p || dk.startsWith(p + '/')) vfsDirs.delete(dk);
          } else return { out: '', err: 'rm: cannot remove ' + t + ': No such file or directory\n', rc: 1 };
        }
        return { out: '', err: '', rc: 0 };
      }
      // Pipe / text filters
      if (cmd === 'grep') {
        const ci = rest.includes('-i');
        const pat = rest.find((a) => !a.startsWith('-')) || '';
        const src = stdinText != null ? stdinText : '';
        const lines = src.split('\n').filter((l) => l.length > 0 && (ci ? l.toLowerCase().includes(pat.toLowerCase()) : l.includes(pat)));
        return { out: lines.join('\n') + (lines.length ? '\n' : ''), err: '', rc: lines.length ? 0 : 1 };
      }
      if (cmd === 'head') {
        const ni = rest.indexOf('-n');
        const n = ni !== -1 ? Number(rest[ni + 1]) || 10 : 10;
        const lines = (stdinText || '').replace(/\n$/, '').split('\n').slice(0, n);
        return { out: lines.join('\n') + '\n', err: '', rc: 0 };
      }
      if (cmd === 'tail') {
        const ni = rest.indexOf('-n');
        const n = ni !== -1 ? Number(rest[ni + 1]) || 10 : 10;
        const lines = (stdinText || '').replace(/\n$/, '').split('\n').slice(-n);
        return { out: lines.join('\n') + '\n', err: '', rc: 0 };
      }
      if (cmd === 'wc') {
        const s = stdinText || '';
        const lc = s ? s.replace(/\n$/, '').split('\n').length : 0;
        const wc = s.trim() ? s.trim().split(/\s+/).length : 0;
        const cc = s.length;
        if (rest.includes('-l')) return { out: lc + '\n', err: '', rc: 0 };
        if (rest.includes('-w')) return { out: wc + '\n', err: '', rc: 0 };
        if (rest.includes('-c')) return { out: cc + '\n', err: '', rc: 0 };
        return { out: '  ' + lc + '  ' + wc + '  ' + cc + '\n', err: '', rc: 0 };
      }
      if (cmd === 'sort') {
        let lines = (stdinText || '').replace(/\n$/, '').split('\n').filter(Boolean).sort();
        if (rest.includes('-u')) lines = [...new Set(lines)];
        if (rest.includes('-r')) lines.reverse();
        return { out: lines.join('\n') + (lines.length ? '\n' : ''), err: '', rc: 0 };
      }
      if (cmd === 'uniq') {
        const out = [];
        for (const l of (stdinText || '').replace(/\n$/, '').split('\n')) {
          if (out[out.length - 1] !== l) out.push(l);
        }
        return { out: out.join('\n') + (out.length ? '\n' : ''), err: '', rc: 0 };
      }
      if (cmd === 'help') {
        return {
          out: '',
          err: '',
          rc: 0,
          html: '<span class="t-bright">bsh 1.0 builtins:</span> ls, ll, cd, pwd, cat, mkdir, touch, echo, grep, head, tail, wc, sort, uniq, env, export, unset, alias, history, which, whoami, uname, clear, exit\n<span class="t-bright">BrishStack CLI:</span>  bstack create | add &lt;pkgs&gt; | dev | doctor [--fix] | upgrade | icons [q] | theme | info | --version\n<span class="t-muted">Operators:</span>       | (pipe), ;, &amp;&amp;, ||, quotes, $VAR, $? · Tab complete · Ctrl+C / Ctrl+L',
        };
      }
      // BrishStack unified CLI (brishstack / bstack)
      if (cmd === 'bstack' || cmd === 'brishstack') {
        const sub = (rest[0] || '--help').toLowerCase();
        const sargs = rest.slice(1);
        if (sub === '--version' || sub === '-v') return { out: '@brishstack/cli 0.1.0\n', err: '', rc: 0 };
        if (sub === '--help' || sub === '-h' || sub === 'help') {
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-bright">Usage:</span> bstack &lt;command&gt; [options]\n  <span class="t-cyan">create</span>          Interactive project wizard\n  <span class="t-cyan">add &lt;pkgs&gt;</span>      Install @brishstack/* packages (with all they need)\n  <span class="t-cyan">dev</span>             Start Vite + raw TTY Dev Hub (o·a·t·i·d·c·r·q)\n  <span class="t-cyan">doctor [--fix]</span>  Verify runtime, lockstep versions &amp; CSS safety\n  <span class="t-cyan">upgrade</span>         Upgrade all @brishstack/* in lockstep\n  <span class="t-cyan">icons [q]</span>       Search 304 UI icons + 32 brand logos\n  <span class="t-cyan">theme</span>           Open Rain &amp; Theme Studio\n  <span class="t-cyan">info</span>            Print ecosystem versions &amp; stats',
          };
        }
        if (sub === 'create') {
          waveAcross(620, 10);
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-cyan">┌</span>  <span class="t-bright">bstack create</span>\n<span class="t-muted">│</span>\n<span class="t-green">◇</span>  Template   <span class="t-bright">Full App</span> (web · css · vite)\n<span class="t-green">◇</span>  Extras     <span class="t-bright">router, ui, icons</span>\n<span class="t-cyan">└</span>  <span class="t-green">Scaffolded ~/my-app in 1.4s.</span> Run <span class="t-amber">bstack dev</span> to start.',
          };
        }
        if (sub === 'add') {
          const pkgs = sargs.length ? sargs : ['ui', 'icons'];
          const ids = pkgs.map((p) => p.replace(/^@brishstack\//, ''));
          const names = ids.map((id) => '@brishstack/' + id);
          const along = [...new Set(ids.flatMap((id) => (Object.hasOwn(FACTS, id) ? FACTS[id].comes : [])))].filter((id) => !ids.includes(id)).sort();
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-green">◆</span>  Installing <span class="t-cyan">' + escHtml(names.join(' ')) + '</span>\n<span class="t-muted">│</span>  ' + (along.length ? 'Comes along: ' + along.join(' · ') : 'Needs no other package') + '\n<span class="t-green">└</span>  Added ' + pkgs.length + ' package' + (pkgs.length === 1 ? '' : 's') + '.',
          };
        }
        if (sub === 'doctor') {
          const fix = sargs.includes('--fix');
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-cyan">┌</span>  <span class="t-bright">bstack doctor' + (fix ? ' --fix' : '') + '</span>\n<span class="t-green">│  ✓</span> Node.js runtime (&gt;= 22)\n<span class="t-green">│  ✓</span> Lockstep @brishstack/* versions\n<span class="t-green">│  ✓</span> Single-package install graph clean\n<span class="t-green">│  ✓</span> Hostile-input CSS safety active\n<span class="t-cyan">└</span>  <span class="t-green">All 4 checks passed.</span>' + (fix ? ' <span class="t-muted">(nothing to fix)</span>' : ''),
          };
        }
        if (sub === 'upgrade') {
          return { out: '', err: '', rc: 0, html: '<span class="t-green">✓</span>  All installed @brishstack/* packages are aligned in lockstep.' };
        }
        if (sub === 'icons') {
          const q = sargs.join(' ') || 'droplet';
          state.ifQuery = q;
          state.ifCat = 'All';
          openWindow('icons');
          const iw = wins.get('icons');
          if (iw) renderIconFinder(iw.el.querySelector('.mac-win-body'));
          return { out: '', err: '', rc: 0, html: '<span class="t-green">◆</span>  Opened Icon Finder filtered to <span class="t-amber">' + escHtml(q) + '</span>.' };
        }
        if (sub === 'theme') {
          state.settingsTab = 'appearance';
          openWindow('settings');
          const sw = wins.get('settings');
          if (sw) renderSettings(sw.el.querySelector('.mac-win-body'));
          return { out: '', err: '', rc: 0, html: '<span class="t-pink">◆</span>  Opened System Settings → Appearance.' };
        }
        if (sub === 'info') {
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-bright">BrishStack Ecosystem</span>\n  packages:  js · css · primitives · icons · ui · router · press · editor · cli\n  shell:     bsh 1.0 (BrishOS in-house shell)\n  icons:     304 UI (18 sets) + 32 brand logos\n  ui:        84 components + Theme Builder\n  docs:      9 sites from Markdown',
          };
        }
        if (sub === 'dev') {
          state.bshRawDev = true;
          return {
            out: '',
            err: '',
            rc: 0,
            html: '<span class="t-green">✓</span>  <span class="t-bright">BrishStack Dev Hub</span> ready on <span class="t-cyan">http://localhost:5173</span>\n<span class="t-muted">   Raw TTY mode:</span> <span class="t-cyan">o</span> open · <span class="t-cyan">a</span> add · <span class="t-cyan">t</span> theme · <span class="t-cyan">i</span> icons · <span class="t-cyan">d</span> doctor · <span class="t-cyan">c</span> clear · <span class="t-cyan">r</span> restart · <span class="t-cyan">q</span> quit',
          };
        }
        return { out: '', err: 'bstack: unknown command: ' + sub + '\n', rc: 1 };
      }
      return { out: '', err: 'bsh: command not found: ' + cmd + '\n', rc: 127 };
    };

    const runLine = (raw, { echo = true } = {}) => {
      const line = raw.trim();
      if (echo) appendEcho(raw);
      if (!line) { updatePrompt(); return; }
      state.termHistory.unshift(raw);
      state.termHistIdx = -1;

      // Split into chained statements (; / && / ||)
      const tokens = tokenize(line);
      const stmts = [];
      let cur = [];
      let op = ';';
      for (const tok of tokens) {
        if (tok === ';' || tok === '&&' || tok === '||') {
          if (cur.length) stmts.push({ op, tokens: cur });
          cur = [];
          op = tok;
        } else cur.push(tok);
      }
      if (cur.length) stmts.push({ op, tokens: cur });

      for (const st of stmts) {
        if (st.op === '&&' && lastStatus !== 0) continue;
        if (st.op === '||' && lastStatus === 0) continue;
        // Split statement into pipeline segments
        const stages = [[]];
        for (const tok of st.tokens) {
          if (tok === '|') stages.push([]);
          else stages[stages.length - 1].push(tok);
        }
        let pipeData = null;
        let lastRes = { out: '', err: '', rc: 0 };
        for (let i = 0; i < stages.length; i++) {
          lastRes = runSingle(stages[i], pipeData);
          pipeData = lastRes.out;
          if (lastRes.err) appendLine('<span class="t-red">' + escHtml(lastRes.err.replace(/\n$/, '')) + '</span>');
        }
        lastStatus = lastRes.rc;
        if (!lastRes.clear) {
          if (lastRes.html) {
            for (const hl of lastRes.html.split('\n')) appendLine(hl);
          } else if (lastRes.lsColors && stages.length === 1) {
            appendLine(lastRes.lsColors.map(([n, t]) => t === 'dir' ? '<span class="t-dir">' + escHtml(n) + '/</span>' : escHtml(n)).join('  '));
          } else if (lastRes.out) {
            appendText(lastRes.out);
          }
        }
      }
      updatePrompt();
      screen.scrollTop = screen.scrollHeight;
    };

    const handleRawDevKey = (k) => {
      if (k === 'o') { appendLine('<span class="t-cyan">[dev]</span> Opening Playground window…'); openWindow('playground'); }
      else if (k === 'a') { appendLine('<span class="t-cyan">[dev]</span> Adding @brishstack/router… <span class="t-green">done</span>'); }
      else if (k === 't') {
        appendLine('<span class="t-cyan">[dev]</span> Opening System Settings → Appearance…');
        state.settingsTab = 'appearance';
        openWindow('settings');
        const sw = wins.get('settings');
        if (sw) renderSettings(sw.el.querySelector('.mac-win-body'));
      }
      else if (k === 'i') { appendLine('<span class="t-cyan">[dev]</span> Opening Icon Finder…'); openWindow('icons'); }
      else if (k === 'd') {
        const res = runSingle(['bstack', 'doctor'], null);
        for (const hl of res.html.split('\n')) appendLine(hl);
      } else if (k === 'c') { scroll.innerHTML = ''; }
      else if (k === 'r') { appendLine('<span class="t-cyan">↻</span> Restarting dev server… <span class="t-green">ready in 82ms</span>'); }
      else if (k === 'q') {
        state.bshRawDev = false;
        appendLine('<span class="t-muted">Stopped Dev Hub — returned to bsh.</span>');
        updatePrompt();
      }
      screen.scrollTop = screen.scrollHeight;
    };

    const tabComplete = () => {
      const val = input.value;
      const spaceIdx = val.lastIndexOf(' ');
      if (spaceIdx === -1) {
        const matches = BSH_BUILTINS.filter((c) => c.startsWith(val));
        if (matches.length === 1) input.value = matches[0] + ' ';
        else if (matches.length > 1) {
          appendEcho(val);
          appendLine(matches.map((m) => '<span class="t-cyan">' + m + '</span>').join('  '));
        }
      } else {
        const prefix = val.slice(0, spaceIdx + 1);
        const token = val.slice(spaceIdx + 1);
        if (/^(bstack|brishstack)\s+$/.test(prefix) || /^(bstack|brishstack)\s/.test(val)) {
          const matches = BSTACK_SUBS.filter((c) => c.startsWith(token));
          if (matches.length === 1) input.value = prefix + matches[0];
          else if (matches.length > 1) {
            appendEcho(val);
            appendLine(matches.map((m) => '<span class="t-cyan">' + m + '</span>').join('  '));
          }
          return;
        }
        const entries = listDir(cwd).map(([n, t]) => t === 'dir' ? n + '/' : n);
        const matches = entries.filter((n) => n.startsWith(token));
        if (matches.length === 1) input.value = prefix + matches[0];
        else if (matches.length > 1) {
          appendEcho(val);
          appendLine(matches.join('  '));
        }
      }
    };

    input.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (state.bshRawDev) {
          state.bshRawDev = false;
          appendEcho('^C');
          appendLine('<span class="t-muted">Stopped Dev Hub.</span>');
        } else {
          appendEcho(input.value + '^C');
          input.value = '';
        }
        lastStatus = 130;
        updatePrompt();
        return;
      }
      if (e.ctrlKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        scroll.innerHTML = '';
        return;
      }
      if (state.bshRawDev) {
        e.preventDefault();
        if (e.key.length === 1) handleRawDevKey(e.key.toLowerCase());
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        runLine(val);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (state.termHistIdx + 1 < state.termHistory.length) {
          state.termHistIdx++;
          input.value = state.termHistory[state.termHistIdx];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (state.termHistIdx > 0) {
          state.termHistIdx--;
          input.value = state.termHistory[state.termHistIdx];
        } else {
          state.termHistIdx = -1;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        tabComplete();
      } else if (e.ctrlKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        input.setSelectionRange(0, 0);
      } else if (e.ctrlKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        const len = input.value.length;
        input.setSelectionRange(len, len);
      } else if (e.ctrlKey && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        input.value = input.value.slice(input.selectionStart || 0);
      } else if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.value = input.value.slice(0, input.selectionStart || 0);
      }
    });

    screen.addEventListener('click', () => {
      if (String(window.getSelection?.() || '').length > 0) return;
      input.focus();
    });

    // Boot banner (brishstack visitor sandbox)
    appendLine('<span class="bsh-banner">' + APP_MARKS.brishSm + '<span class="t-cyan">brishstack · bsh 1.0</span> <span class="t-muted">(visitor sandbox) — USER=' + escHtml(bshEnv.USER) + ' · SHELL=/bin/bsh</span></span>');
    appendLine('<span class="t-muted">Type</span> <span class="t-amber">help</span> <span class="t-muted">or</span> <span class="t-amber">bstack --help</span><span class="t-muted">. System paths &amp; env are read-only; workspace</span> ~/my-app <span class="t-muted">is writable.</span>');
    appendLine('');
    updatePrompt();

    bshExecFn = (cmd) => runLine(cmd);
    bshRefreshPromptFn = updatePrompt;
    bshRenameUserFn = renameUser;
  }

  const PKG_CATS = [
    ['all', 'All Packages', 'layers', 'linear-gradient(145deg,#a78bfa,#6d28d9)'],
    ['core', 'Core Runtime', 'zap', 'linear-gradient(145deg,#2f7bff,#1d4ed8)'],
    ['design', 'UI & Design', 'palette', 'linear-gradient(145deg,#f472b6,#db2777)'],
    ['tooling', 'Tooling', 'terminal', 'linear-gradient(145deg,#22d3ee,#0f4c81)'],
  ];
  const PKG_GROUP = { js: 'core', router: 'core', css: 'design', primitives: 'design', icons: 'design', ui: 'design', editor: 'design', press: 'tooling', cli: 'tooling' };

  function renderPackages(body) {
    if (!body.querySelector('.os-settings')) {
      body.innerHTML = `
        <div class="os-settings">
          <aside class="os-sidebar" aria-label="Package categories">
            <div class="os-profile">
              <span class="os-profile-badge">${APP_MARKS.packages}</span>
              <span class="os-profile-info">
                <span class="os-profile-name">Packages</span>
                <span class="os-profile-sub">9 packages · MIT</span>
              </span>
            </div>
            <div class="os-search-wrap">
              ${ICONS.search}
              <input type="search" class="os-search" id="pkgSearch" placeholder="Filter packages…" value="${escHtml(state.pkgQuery)}" aria-label="Filter packages">
            </div>
            <nav class="os-nav-list" id="pkgNavList"></nav>
          </aside>
          <section class="os-main" id="pkgMain"></section>
          <div class="mac-sb-backdrop" data-sb-close aria-hidden="true"></div>
        </div>`;
      body.querySelector('#pkgSearch').addEventListener('input', (e) => {
        state.pkgQuery = e.target.value;
        updatePackagesPane(body);
      });
    }
    updatePackagesNav(body);
    updatePackagesPane(body);
  }
  function updatePackagesNav(body) {
    const nav = body.querySelector('#pkgNavList');
    if (!nav) return;
    nav.innerHTML = PKG_CATS.map(([id, label, icon, bg]) => {
      const cnt = id === 'all' ? PACKAGES_LIST.length : PACKAGES_LIST.filter((p) => PKG_GROUP[p.id] === id).length;
      return `<button type="button" class="os-nav-btn ${state.pkgCat === id ? 'on' : ''}" data-pkg-cat="${id}">
        <span class="os-nav-ico" style="background:${bg}">${ICONS[icon]}</span>
        <span style="flex:1">${label}</span>
        <span class="if-cat-cnt">${cnt}</span>
      </button>`;
    }).join('');
    nav.querySelectorAll('[data-pkg-cat]').forEach((b) => {
      b.onclick = () => { state.pkgCat = b.dataset.pkgCat; updatePackagesNav(body); updatePackagesPane(body); };
    });
  }
  function updatePackagesPane(body) {
    const main = body.querySelector('#pkgMain');
    if (!main) return;
    const q = state.pkgQuery.trim().toLowerCase();
    const list = PACKAGES_LIST.filter((p) => {
      if (state.pkgCat !== 'all' && PKG_GROUP[p.id] !== state.pkgCat) return false;
      if (!q) return true;
      return has(q, p.name, p.desc, p.stat);
    });
    const needs = ({ comes, optional }) => (comes.length ? 'Comes with ' + comes.join(', ') : 'Needs no other package') + (optional.length ? ' · Optional: ' + optional.join(', ') : '');
    const title = PKG_CATS.find((c) => c[0] === state.pkgCat)?.[1] || 'Packages';
    main.innerHTML = `
      <h2 class="os-h2">${title}</h2>
      <p class="os-label">${list.length} package${list.length === 1 ? '' : 's'} · Install one, and what it needs comes along</p>
      <div class="os-group">
        ${list.length ? list.map((p) => `
          <div class="os-row">
            <div class="os-row-info" style="flex:1">
              <span class="pkg-row-head"><span class="w-pkg-dot" style="--pkg-c:${p.color}"></span><span class="pkg-row-name">${p.name}</span><span class="pkg-row-stat">${p.stat}</span></span>
              <span class="os-row-sub">${p.desc}</span>
              <span class="os-row-sub">${needs(FACTS[p.id])}</span>
            </div>
            <div class="os-row-actions">
              <button type="button" class="w-btn" data-copy-pkg="${escHtml(FACTS[p.id].install[state.pm])}">${ICONS.copy.replace('width="22" height="22"', 'width="12" height="12"')} Copy</button>
              ${FACTS[p.id].start ? `<a class="w-btn" href="${p.href}/${FACTS[p.id].start}">Start</a>` : ''}
              <a class="w-btn w-btn-primary" href="${p.href}">Docs ${ICONS['external-link'].replace('width="22" height="22"', 'width="12" height="12"')}</a>
            </div>
          </div>
        `).join('') : '<div class="os-row"><span class="os-row-sub">No matching packages</span></div>'}
      </div>`;
    main.querySelectorAll('[data-copy-pkg]').forEach((b) => {
      b.onclick = () => { navigator.clipboard?.writeText(b.dataset.copyPkg).catch(() => {}); toast('Copied: ' + b.dataset.copyPkg.split('\n')[0]); };
    });
  }

  function renderWinContent(id, body) {
    if (id === 'playground') {
      const theme = resolveTheme(state.themePref);
      const mods = [
        ['@brishstack/js', 'Signals & JSX'],
        ['@brishstack/ui', '84 components'],
        ['@brishstack/css', '62 safe classes'],
        ['@brishstack/icons', '304 + 32 logos'],
        ['@brishstack/primitives', '45 primitives'],
        ['@brishstack/router', '5.3 kB core'],
        ['@brishstack/store', 'State with levels'],
      ];
      body.innerHTML = `
        <div class="pg-settings">
          <aside class="os-sidebar" aria-label="Playground modules">
            <div class="os-profile">
              <span class="os-profile-badge">${APP_MARKS.playground}</span>
              <span class="os-profile-info">
                <span class="os-profile-name">Playground</span>
                <span class="os-profile-sub">Live Compiler</span>
              </span>
            </div>
            <p class="os-label" style="margin:.4rem 0 .2rem .2rem">Sandbox Modules</p>
            <div class="os-group" style="margin-bottom:.4rem">
              ${mods.map(([name, sub]) => `<div class="os-row" style="padding:.44rem .62rem;min-height:0"><div class="os-row-info"><span class="os-row-title" style="font-size:.71rem;font-family:ui-monospace,Menlo,monospace">${name}</span><span class="os-row-sub" style="font-size:.65rem">${sub}</span></div></div>`).join('')}
            </div>
            <button type="button" class="w-btn" id="pgReloadBtn">${ICONS.refresh.replace('width="22" height="22"', 'width="12" height="12"')} Reload Sandbox</button>
            <a class="w-btn w-btn-primary" href="${__DOCS}/playground/">Full Page ${ICONS['external-link'].replace('width="22" height="22"', 'width="12" height="12"')}</a>
          </aside>
          <div class="pg-frame-wrap">
            <iframe id="pgFrame" class="pg-frame" src="/playground-embed.html?theme=${theme}" title="BrishStack Playground"></iframe>
          </div>
          <div class="mac-sb-backdrop" data-sb-close aria-hidden="true"></div>
        </div>`;
      const frame = body.querySelector('#pgFrame');
      frame.addEventListener('load', syncIframeTheme);
      body.querySelector('#pgReloadBtn').onclick = () => { frame.src = '/playground-embed.html?theme=' + resolveTheme(state.themePref) + '&r=' + Date.now(); };
    } else if (id === 'cli') {
      renderTerminal(body);
    } else if (id === 'icons') {
      renderIconFinder(body);
    } else if (id === 'settings') {
      renderSettings(body);
    } else if (id === 'packages') {
      renderPackages(body);
    }
  }

  // ---------------- Window Mechanics + Animated Zoom + Genie ----------------
  function applyRect(w, rect) {
    w.rect = { ...rect };
    w.el.style.left = rect.x + 'px';
    w.el.style.top = rect.y + 'px';
    w.el.style.width = rect.w + 'px';
    w.el.style.height = rect.h + 'px';
  }
  function updateDockIndicators() {
    for (const [id, w] of wins) {
      const slot = dock.querySelector(`.mac-dock-slot[data-app="${id}"]`);
      if (!slot) continue;
      slot.dataset.running = String(w.open);
      slot.dataset.minimized = String(w.open && w.minimized);
    }
  }
  function focusWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    hideCard();
    state.focusedId = id;
    w.el.style.zIndex = String(++state.zTop);
    for (const [oid, ow] of wins) ow.el.classList.toggle('is-focused', oid === id);
  }
  function setZoomButtonIcon(w) {
    const btn = w.el.querySelector('[data-wctl="zoom"]');
    if (!btn) return;
    btn.innerHTML = w.zoomed ? ICONS.collapseSm : ICONS.expandSm;
    btn.setAttribute('aria-label', w.zoomed ? 'Restore' : 'Maximize');
    w.el.classList.toggle('is-maximized', w.zoomed);
  }

  // ---------------- Two-Phase macOS Quartz Genie Effect ----------------
  const gClamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const gEaseInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const gEaseOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function applyGenieGeometry(id, p) {
    const w = wins.get(id);
    if (!w) return;
    const clampedP = gClamp(p, 0, 1);
    w.genieP = clampedP;

    const slot = dock.querySelector(`.mac-dock-slot[data-app="${id}"]`);
    const ir = slot.getBoundingClientRect();
    const dx = ir.left + ir.width / 2;
    const dy = ir.top + 10;
    const nw = Math.max(26, ir.width * 0.62);
    const { x: wx, y: wy, w: ww, h: wh } = w.rect;

    // Phase 1: Funnel pinch & bottom lock to the Dock icon
    const pPinch = gEaseInOutCubic(gClamp(clampedP / 0.44, 0, 1));
    const pBot = gEaseOutCubic(gClamp(clampedP / 0.48, 0, 1));
    // Phase 2: Vertical suction sliding the whole window down through the curved neck
    const pTop = gEaseInOutCubic(gClamp((clampedP - 0.16) / 0.84, 0, 1));

    const curTop = wy + ((dy - 6) - wy) * pTop;
    const curBot = (wy + wh) + (dy - (wy + wh)) * pBot;
    const curH = Math.max(2, curBot - curTop);
    const totalSpanY = Math.max(1, dy - wy);

    const xL = (y) => {
      const tNorm = gClamp((y - wy) / totalSpanY, 0, 1);
      const s = 0.5 * (1 - Math.cos(Math.PI * tNorm));
      return wx + ((dx - nw / 2) - wx) * s * pPinch;
    };
    const xR = (y) => {
      const tNorm = gClamp((y - wy) / totalSpanY, 0, 1);
      const s = 0.5 * (1 - Math.cos(Math.PI * tNorm));
      return (wx + ww) + ((dx + nw / 2) - (wx + ww)) * s * pPinch;
    };

    const minX = Math.min(xL(curTop), xL(curBot));
    const maxX = Math.max(xR(curTop), xR(curBot));
    const spanX = Math.max(2, maxX - minX);

    // 56-vertex silky S-curve polygon
    const N = 28;
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const y = curTop + f * curH;
      const lxPct = gClamp(((xL(y) - minX) / spanX) * 100, 0, 100).toFixed(2);
      const rxPct = gClamp(((xR(y) - minX) / spanX) * 100, 0, 100).toFixed(2);
      const yPct = (f * 100).toFixed(2);
      leftPts.push(lxPct + '% ' + yPct + '%');
      rightPts.unshift(rxPct + '% ' + yPct + '%');
    }

    w.el.style.clipPath = 'polygon(' + [...leftPts, ...rightPts].join(', ') + ')';
    w.el.style.transform =
      'translate3d(' + (minX - wx).toFixed(2) + 'px, ' + (curTop - wy).toFixed(2) + 'px, 0) ' +
      'scale(' + (spanX / ww).toFixed(5) + ', ' + (curH / wh).toFixed(5) + ')';
    w.el.style.opacity = clampedP > 0.90 ? String(Math.max(0, 1 - (clampedP - 0.90) / 0.10)) : '1';
  }
  function clearGenieStyles(w) {
    w.el.classList.remove('is-genie');
    w.el.style.clipPath = '';
    w.el.style.transform = '';
    w.el.style.opacity = '';
  }
  function popIcon(id) {
    const btn = dock.querySelector(`.mac-app[data-dock-app="${id}"]`);
    if (!btn) return;
    btn.classList.remove('popping');
    void btn.offsetWidth;
    btn.classList.add('popping');
    btn.addEventListener('animationend', () => btn.classList.remove('popping'), { once: true });
  }
  function animateGenie(id, dir, done) {
    const w = wins.get(id);
    if (!w) return;
    if (w.raf) { cancelAnimationFrame(w.raf); w.raf = 0; }
    const targetP = dir === 'min' ? 1 : 0;
    if (state.reduceMotion) {
      w.animating = false;
      w.genieDir = null;
      w.genieP = targetP;
      clearGenieStyles(w);
      done?.();
      return;
    }
    w.animating = true;
    w.genieDir = dir;
    w.el.classList.add('is-genie');
    const startP = w.genieP;
    const dist = Math.abs(targetP - startP);
    if (dist < 0.001) {
      w.animating = false;
      w.genieDir = null;
      w.genieP = targetP;
      clearGenieStyles(w);
      done?.();
      return;
    }
    if (dir === 'restore') {
      w.el.classList.add('is-open');
      w.el.dataset.minimized = 'false';
      focusWindow(id);
    }
    const dur = Math.max(80, state.genieMs * dist);
    let start = null;
    const tick = (now) => {
      if (start === null) start = now;
      const raw = Math.min(1, (now - start) / dur);
      const p = startP + (targetP - startP) * raw;
      applyGenieGeometry(id, p);
      if (raw < 1) {
        w.raf = requestAnimationFrame(tick);
      } else {
        w.raf = 0;
        w.animating = false;
        w.genieDir = null;
        w.genieP = targetP;
        clearGenieStyles(w);
        done?.();
      }
    };
    w.raf = requestAnimationFrame(tick);
  }
  function bounceIcon(id) {
    const btn = dock.querySelector(`.mac-app[data-dock-app="${id}"]`);
    if (!btn) return;
    btn.classList.remove('bouncing');
    void btn.offsetWidth;
    btn.classList.add('bouncing');
    btn.addEventListener('animationend', () => btn.classList.remove('bouncing'), { once: true });
  }
  function catchIcon(id) {
    const btn = dock.querySelector(`.mac-app[data-dock-app="${id}"]`);
    if (!btn) return;
    btn.classList.remove('catching');
    void btn.offsetWidth;
    btn.classList.add('catching');
    btn.addEventListener('animationend', () => btn.classList.remove('catching'), { once: true });
  }
  function minimizeWindow(id) {
    const w = wins.get(id);
    if (!w || !w.open || (w.minimized && !w.animating)) return;
    if (w.animating && w.genieDir === 'min') return;
    animateGenie(id, 'min', () => {
      w.minimized = true;
      w.genieP = 1;
      w.el.classList.remove('is-open', 'is-focused');
      w.el.dataset.minimized = 'true';
      updateDockIndicators();
      catchIcon(id);
    });
  }
  function restoreWindow(id) {
    const w = wins.get(id);
    if (!w || !w.open || (!w.minimized && !(w.animating && w.genieDir === 'min'))) return;
    w.minimized = false;
    updateDockIndicators();
    popIcon(id);
    animateGenie(id, 'restore', () => {
      w.genieP = 0;
      w.el.classList.add('is-open');
      w.el.dataset.minimized = 'false';
      focusWindow(id);
      updateDockIndicators();
    });
  }
  function ensureWindowRendered(id) {
    const w = wins.get(id);
    if (!w || w.rendered) return;
    w.rendered = true;
    renderWinContent(id, w.el.querySelector('.mac-win-body'));
  }
  function openWindow(id, { instant = false } = {}) {
    const w = wins.get(id);
    if (!w) return;
    ensureWindowRendered(id);
    if (w.open && (w.minimized || (w.animating && w.genieDir === 'min'))) { restoreWindow(id); return; }
    if (w.open) { focusWindow(id); return; }
    w.open = true;
    w.minimized = false;
    w.genieP = 0;
    w.el.dataset.minimized = 'false';
    w.el.classList.add('is-open');
    if (id === 'settings') syncDropsInto(w.el.querySelector('#wLiveDrops'));
    focusWindow(id);
    updateDockIndicators();
    if (!instant) bounceIcon(id);
  }
  function closeWindow(id) {
    const w = wins.get(id);
    if (!w) return;
    if (w.raf) { cancelAnimationFrame(w.raf); w.raf = 0; }
    w.open = false;
    w.minimized = false;
    w.zoomed = false;
    w.animating = false;
    w.genieDir = null;
    w.genieP = 0;
    clearGenieStyles(w);
    setZoomButtonIcon(w);
    w.el.classList.remove('is-open', 'is-focused', 'is-zooming');
    w.el.dataset.minimized = 'false';
    updateDockIndicators();
  }
  function toggleZoom(id) {
    const w = wins.get(id);
    if (!w) return;
    clearTimeout(w.zoomTimer);
    w.el.classList.add('is-zooming');
    if (!w.zoomed) {
      w.savedRect = { ...w.rect };
      applyRect(w, {
        x: 20,
        y: MIN_TOP + 8,
        w: Math.max(400, window.innerWidth - 40),
        h: Math.max(280, window.innerHeight - MIN_TOP - DOCK_CLEARANCE - 16),
      });
      w.zoomed = true;
    } else {
      applyRect(w, w.savedRect || initialRect(WIN_SPECS[id]));
      w.zoomed = false;
    }
    setZoomButtonIcon(w);
    focusWindow(id);
    w.zoomTimer = setTimeout(() => w.el.classList.remove('is-zooming'), 340);
  }

  // Build all 5 windows
  for (const [id, spec] of Object.entries(WIN_SPECS)) {
    const el = document.createElement('section');
    el.className = 'mac-win';
    el.dataset.win = id;
    el.dataset.minimized = 'false';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', spec.title);
    const linkHtml = spec.link
      ? `<a class="mac-tb-link" href="${spec.link.href}">${spec.link.label} ${ICONS['external-link'].replace('width="22" height="22"', 'width="11" height="11"')}</a>`
      : '';
    const sbToggleHtml = spec.hasSidebar
      ? `<button type="button" class="mac-sb-toggle" data-wctl="sidebar" aria-label="Toggle sidebar" title="Toggle sidebar">${ICONS.panelLeft}</button>`
      : '';
    el.innerHTML = `
      <div class="mac-titlebar" data-drag>
        <div class="mac-tb-left">
          <div class="mac-lights">
            <button type="button" class="mac-light" data-wctl="close" aria-label="Close">${ICONS.closeSm}</button>
            <button type="button" class="mac-light" data-wctl="min" aria-label="Minimize">${ICONS.minusSm}</button>
            <button type="button" class="mac-light" data-wctl="zoom" aria-label="Maximize">${ICONS.expandSm}</button>
          </div>
          ${sbToggleHtml}
        </div>
        <span class="mac-title">${spec.title}</span>
        <div class="mac-tb-actions">${linkHtml}</div>
      </div>
      <div class="mac-win-body${spec.pad ? ' pad' : ''}"></div>
      <div class="mac-rz mac-rz-n" data-rz="n" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-s" data-rz="s" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-e" data-rz="e" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-w" data-rz="w" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-nw" data-rz="nw" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-ne" data-rz="ne" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-sw" data-rz="sw" aria-hidden="true"></div>
      <div class="mac-rz mac-rz-se" data-rz="se" aria-hidden="true"></div>
    `;
    desktop.appendChild(el);

    const rect = initialRect(spec);
    const wObj = { el, open: false, minimized: false, zoomed: false, rendered: false, animating: false, genieDir: null, genieP: 0, rect, savedRect: null, raf: 0, zoomTimer: 0 };
    wins.set(id, wObj);
    applyRect(wObj, rect);

    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      focusWindow(id);
    });
    el.querySelector('[data-wctl="close"]').onclick = (e) => { e.stopPropagation(); closeWindow(id); };
    el.querySelector('[data-wctl="min"]').onclick = (e) => { e.stopPropagation(); minimizeWindow(id); };
    el.querySelector('[data-wctl="zoom"]').onclick = (e) => { e.stopPropagation(); toggleZoom(id); };
    const sbBtn = el.querySelector('[data-wctl="sidebar"]');
    if (sbBtn) {
      sbBtn.onclick = (e) => {
        e.stopPropagation();
        const bodyW = el.querySelector('.mac-win-body').clientWidth;
        if (bodyW <= 660) el.classList.toggle('sb-open');
        else el.classList.toggle('sb-collapsed');
      };
    }
    el.addEventListener('click', (e) => {
      if (!el.classList.contains('sb-open')) return;
      if (e.target.closest('[data-sb-close], .os-nav-btn, .if-cat')) {
        e.stopPropagation();
        el.classList.remove('sb-open');
      }
    });

    const tb = el.querySelector('[data-drag]');
    tb.addEventListener('dblclick', (e) => {
      if (e.target.closest('.mac-lights, .mac-tb-actions, .mac-sb-toggle')) return;
      toggleZoom(id);
    });
    tb.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.mac-lights, .mac-tb-actions, .mac-sb-toggle') || e.button !== 0) return;
      e.stopPropagation();
      focusWindow(id);
      const startX = e.clientX;
      const startY = e.clientY;
      const orig = { ...wObj.rect };
      document.body.classList.add('is-dragging-win');
      tb.setPointerCapture(e.pointerId);
      const onMove = (ev) => {
        const nx = Math.max(-orig.w + 90, Math.min(window.innerWidth - 90, orig.x + ev.clientX - startX));
        const ny = Math.max(MIN_TOP, Math.min(window.innerHeight - 60, orig.y + ev.clientY - startY));
        if (wObj.zoomed) { wObj.zoomed = false; setZoomButtonIcon(wObj); }
        applyRect(wObj, { ...wObj.rect, x: nx, y: ny });
      };
      const onUp = (ev) => {
        document.body.classList.remove('is-dragging-win');
        tb.releasePointerCapture(ev.pointerId);
        tb.removeEventListener('pointermove', onMove);
        tb.removeEventListener('pointerup', onUp);
      };
      tb.addEventListener('pointermove', onMove);
      tb.addEventListener('pointerup', onUp);
    });

    // Unified 8-way native invisible window resize
    el.querySelectorAll('[data-rz]').forEach((handle) => {
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        focusWindow(id);
        const dir = handle.dataset.rz;
        const startX = e.clientX;
        const startY = e.clientY;
        const orig = { ...wObj.rect };
        document.body.classList.add('is-dragging-win');
        handle.setPointerCapture(e.pointerId);
        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          let { x, y, w, h } = orig;
          if (dir.includes('e')) {
            w = Math.max(spec.minW, Math.min(window.innerWidth - orig.x - 6, orig.w + dx));
          }
          if (dir.includes('s')) {
            h = Math.max(spec.minH, Math.min(window.innerHeight - orig.y - 12, orig.h + dy));
          }
          if (dir.includes('w')) {
            const right = orig.x + orig.w;
            const maxX = right - spec.minW;
            x = Math.max(6, Math.min(maxX, orig.x + dx));
            w = right - x;
          }
          if (dir.includes('n')) {
            const bottom = orig.y + orig.h;
            const maxY = bottom - spec.minH;
            y = Math.max(MIN_TOP, Math.min(maxY, orig.y + dy));
            h = bottom - y;
          }
          if (wObj.zoomed) { wObj.zoomed = false; setZoomButtonIcon(wObj); }
          applyRect(wObj, { x, y, w, h });
        };
        const onUp = (ev) => {
          document.body.classList.remove('is-dragging-win');
          handle.releasePointerCapture(ev.pointerId);
          handle.removeEventListener('pointermove', onMove);
          handle.removeEventListener('pointerup', onUp);
        };
        handle.addEventListener('pointermove', onMove);
        handle.addEventListener('pointerup', onUp);
      });
    });
  }

  dock.addEventListener('click', (e) => {
    const appBtn = e.target.closest('[data-dock-app]');
    if (appBtn) { openWindow(appBtn.dataset.dockApp); return; }
    const actBtn = e.target.closest('[data-dock-action]');
    if (!actBtn) return;
    if (actBtn.dataset.dockAction === 'wave') { waveAcross(820, 15); return; }
    if (actBtn.dataset.dockAction === 'search') openSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (!isHome()) return;
    const inField = e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable]');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchDlg?.open) searchDlg.close();
      else openSearch();
      return;
    }
    if (e.key === '/' && state.slashShortcut && !e.metaKey && !e.ctrlKey && !e.altKey && !inField && !searchDlg?.open) {
      e.preventDefault();
      openSearch();
      return;
    }
    if (e.key !== 'Escape') return;
    if (searchDlg?.open) return;
    if (state.focusedId && wins.get(state.focusedId)?.open && !wins.get(state.focusedId)?.minimized) {
      closeWindow(state.focusedId);
    }
  });

  // 8-logo frosted hover card
  const card = document.getElementById('macCard');
  const dot = document.getElementById('mcDot');
  const nameEl = document.getElementById('mcName');
  const statEl = document.getElementById('mcStat');
  const descEl = document.getElementById('mcDesc');
  function showCardFor(link) {
    if (!state.cloudCards) return;
    const info = META[link.dataset.cloud];
    if (!info) return;
    const r = link.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    for (const w of wins.values()) {
      if (!w.open || w.minimized) continue;
      if (cx >= w.rect.x && cx <= w.rect.x + w.rect.w && cy >= w.rect.y && cy <= w.rect.y + w.rect.h) return;
    }
    dot.style.background = info.color;
    dot.style.color = info.color;
    nameEl.textContent = link.dataset.cloud;
    statEl.textContent = info.stat;
    descEl.textContent = info.desc;
    const cardW = 248;
    card.style.left = Math.max(16, Math.min(window.innerWidth - cardW - 16, r.left + r.width / 2 - cardW / 2)) + 'px';
    card.style.top = Math.min(window.innerHeight - 160, r.bottom + 10) + 'px';
    card.classList.add('show');
    card.setAttribute('aria-hidden', 'false');
  }
  function hideCard() { card.classList.remove('show'); card.setAttribute('aria-hidden', 'true'); }
  document.querySelectorAll('.clouds a[data-cloud]').forEach((a) => {
    a.addEventListener('mouseenter', () => showCardFor(a));
    a.addEventListener('focus', () => showCardFor(a));
    a.addEventListener('mouseleave', hideCard);
    a.addEventListener('blur', hideCard);
  });

  // Keep open windows inside viewport bounds when browser resizes
  window.addEventListener('resize', () => {
    for (const [id, w] of wins) {
      if (!w.open) continue;
      if (w.zoomed) {
        applyRect(w, {
          x: 20,
          y: MIN_TOP + 8,
          w: Math.max(360, window.innerWidth - 40),
          h: Math.max(260, window.innerHeight - MIN_TOP - DOCK_CLEARANCE - 16),
        });
        continue;
      }
      const spec = WIN_SPECS[id];
      const maxW = Math.max(spec.minW, window.innerWidth - 16);
      const maxH = Math.max(spec.minH, window.innerHeight - MIN_TOP - 24);
      const nw = Math.min(w.rect.w, maxW);
      const nh = Math.min(w.rect.h, maxH);
      const nx = Math.max(6, Math.min(window.innerWidth - nw - 6, w.rect.x));
      const ny = Math.max(MIN_TOP, Math.min(window.innerHeight - 60, w.rect.y));
      applyRect(w, { x: nx, y: ny, w: nw, h: nh });
    }
  });

  readTheme();

  // ---------------- Going to another page and coming back, without a reload ----------------
  /** A box for searching without our listeners, or those of press. Both start again with a new one. */
  function freshSearch() {
    const old = document.querySelector('dialog.press-search');
    if (!old) return;
    if (old.open) old.close();
    const next = old.cloneNode(true);
    next.removeAttribute('data-state');
    next.removeAttribute('data-part');
    next.querySelector('.hits').replaceChildren();
    next.querySelector('.hits').hidden = true;
    next.querySelector('[role=status]').textContent = '';
    next.querySelector('input').value = '';
    next.querySelector('input').setAttribute('aria-expanded', 'false');
    old.replaceWith(next);
  }
  function leave() {
    if (!isHome()) return;
    setStorm(false);
    hideCard();
    freshSearch();
    searchDlg = undefined;
    stage.remove();
  }
  function comeBack() {
    const fresh = document.querySelector('.front-docs-minimal');
    if (!fresh || fresh === stage) return;
    // The language may be another one now.
    stage.querySelector(':scope > .sr-only').replaceWith(fresh.querySelector(':scope > .sr-only'));
    const parts = '#macDesktop, .mac-dock-wrap, .mac-dock-wrap .mac-app, .mac-dock-wrap .mac-tip';
    const mine = stage.querySelectorAll(parts);
    fresh.querySelectorAll(parts).forEach((from, i) => {
      for (const name of ['aria-label', 'href']) if (from.hasAttribute(name)) mine[i].setAttribute(name, from.getAttribute(name));
      if (from.matches('.mac-tip')) mine[i].textContent = from.textContent;
    });
    fresh.replaceWith(stage);
    freshSearch();
    bindSearch();
    bangla?.everything();
  }
  (globalThis.__pressNav ??= []).push({ dispose: leave, mount: comeBack });

  window.__macos = {
    openWindow, closeWindow, minimizeWindow, restoreWindow, toggleZoom, focusWindow,
    resizeWindow: (id, width, height) => {
      const w = wins.get(id);
      if (!w) return;
      const spec = WIN_SPECS[id];
      const nw = Math.max(spec.minW, Math.min(window.innerWidth - 12, width));
      const nh = Math.max(spec.minH, Math.min(window.innerHeight - MIN_TOP - 16, height));
      const nx = Math.max(6, Math.min(window.innerWidth - nw - 6, Math.round((window.innerWidth - nw) / 2)));
      const ny = Math.max(MIN_TOP + 8, Math.min(window.innerHeight - nh - DOCK_CLEARANCE, Math.round((MIN_TOP + (window.innerHeight - DOCK_CLEARANCE - nh)) / 2)));
      w.zoomed = false;
      setZoomButtonIcon(w);
      w.el.classList.remove('sb-open');
      applyRect(w, { x: nx, y: ny, w: nw, h: nh });
    },
    openSearch, applyTheme, applyDockMag, resetDockMag, setStorm, waveAcross, fillSweep,
    ensureCatalog, setVisitorUser,
    execBsh: (cmd) => { ensureWindowRendered('cli'); return bshExecFn?.(cmd); },
    setGenieFrame: (id, p) => {
      const w = wins.get(id);
      if (!w) return;
      ensureWindowRendered(id);
      hideCard();
      if (!w.open) openWindow(id, { instant: true });
      if (w.raf) { cancelAnimationFrame(w.raf); w.raf = 0; }
      w.el.classList.add('is-genie', 'is-open');
      applyGenieGeometry(id, p);
    },
    clearGenieFrame: (id) => {
      const w = wins.get(id);
      if (!w) return;
      w.genieP = 0;
      clearGenieStyles(w);
    },
    setSettingsTab: (t) => {
      state.settingsTab = t;
      ensureWindowRendered('settings');
      const w = wins.get('settings');
      if (w) renderSettings(w.el.querySelector('.mac-win-body'));
    },
    getState: () => ({
      themePref: state.themePref,
      resolvedTheme: resolveTheme(state.themePref),
      accent: state.accent,
      cornerStyle: state.cornerStyle,
      dockSize: state.dockSize,
      dockScale: state.dockScale,
      dockAutoHide: state.dockAutoHide,
      dockShowDots: state.dockShowDots,
      winBlur: state.winBlur,
      winShadow: state.winShadow,
      genieMs: state.genieMs,
      cloudCards: state.cloudCards,
      bshFontSize: state.bshFontSize,
      bshShowGit: state.bshShowGit,
      reduceMotion: state.reduceMotion,
      reduceTransparency: state.reduceTransparency,
      highContrast: state.highContrast,
      uiScale: state.uiScale,
      slashShortcut: state.slashShortcut,
      focusedId: state.focusedId,
      windows: Object.fromEntries([...wins.entries()].map(([id, w]) => [id, { open: w.open, minimized: w.minimized, zoomed: w.zoomed, rect: w.rect, z: w.el.style.zIndex }])),
    }),
  };
})();
