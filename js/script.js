document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btnCalcular');
  const resultado = document.getElementById('resultado');
  const form = document.getElementById('ovniForm');

  function calcularPuntos(values){
    let pts = 0;
    pts += Number(values.video) || 0;
    pts += Number(values.imagen) || 0;
    if (values.radar) pts += 4;
    if (values.explicacion) pts += 3;
    if (Number(values.testigos) > 3) pts += 2;
    return pts;
  }

  function clasificar(puntos){
    if (puntos >= 9) return {label:'Evidencia fuerte', cls:'strong', emoji:'🚀', rec:'Considerar para archivo oficial.'};
    if (puntos >= 5) return {label:'Evidencia moderada', cls:'medium', emoji:'🔎', rec:'Requiere más datos y verificación.'};
    return {label:'Evidencia débil', cls:'weak', emoji:'⚠️', rec:'Poca confiabilidad, sugerir observación.'};
  }

  btn.addEventListener('click', () => {
    const values = {
      nombre: document.getElementById('nombre').value.trim(),
      lugar: document.getElementById('lugar').value.trim(),
      testigos: document.getElementById('testigos').value,
      video: document.getElementById('video').value,
      imagen: document.getElementById('imagen').value,
      radar: document.getElementById('radar').checked,
      explicacion: document.getElementById('explicacion').checked,
      descripcion: document.getElementById('descripcion').value.trim()
    };

    if (!values.nombre || !values.lugar){
      resultado.className = 'result weak card';
      resultado.innerHTML = '<div class="score">Complete nombre y lugar del avistamiento.</div>';
      return;
    }

    const puntos = calcularPuntos(values);
    const info = clasificar(puntos);

    resultado.className = `result ${info.cls} card`;
    resultado.innerHTML = `
      <div class="score">${info.emoji} ${info.label} — ${puntos} pts</div>
      <div class="meta">Reporte: <strong>${escapeHtml(values.nombre)}</strong> • Lugar: ${escapeHtml(values.lugar)}</div>
      ${values.descripcion ? `<p style="margin-top:8px">${escapeHtml(values.descripcion)}</p>` : ''}
      <p style="margin-top:10px;color:var(--muted)">${info.rec}</p>
    `;
  });

  // small helper
  function escapeHtml(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
});

// Additional interactive features: gallery lightbox and import helper
document.addEventListener('DOMContentLoaded', () => {
  const importBtn = document.getElementById('btnImportar');
  const galleryImgs = document.querySelectorAll('.gallery img');

  // create modal elements
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const modal = document.createElement('div');
  modal.className = 'modal';
  const modalImg = document.createElement('img');
  const caption = document.createElement('div');
  caption.className = 'caption';
  modal.appendChild(modalImg);
  modal.appendChild(caption);
  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);

  function openModal(src, alt){
    modalImg.src = src;
    caption.textContent = alt || '';
    backdrop.classList.add('show');
  }
  function closeModal(){ backdrop.classList.remove('show'); modalImg.src=''; }

  backdrop.addEventListener('click', (e)=>{ if(e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

  galleryImgs.forEach(img => {
    img.addEventListener('click', ()=>{
      // try to open local image first, otherwise open source URL in new tab
      const local = img.getAttribute('src');
      openModal(local, img.alt||'Imagen');
    });
  });

  // show wget command and open war.gov when import is clicked
  if(importBtn){
    importBtn.addEventListener('click', ()=>{
      window.open('https://www.war.gov/ufo/?releaseDate=Release+02','_blank');
      const areaId = 'importHint';
      let area = document.getElementById(areaId);
      if(!area){
        area = document.createElement('pre');
        area.id = areaId;
        area.style.marginTop = '12px';
        area.style.padding = '12px';
        area.style.borderRadius = '8px';
        area.style.background = 'rgba(255,255,255,0.02)';
        area.style.border = '1px solid rgba(255,255,255,0.03)';
        area.style.color = 'var(--muted)';
        area.textContent = `# Comando sugerido: descarga imágenes públicas desde la página de Release 02\n`+
          `mkdir -p img && wget -r -l1 -nd -H -A jpg,jpeg,png -P img "https://www.war.gov/ufo/?releaseDate=Release+02"`;
        const aside = document.querySelector('.promo');
        if(aside) aside.parentNode.insertBefore(area, aside.nextSibling);
      }
      // briefly highlight
      area.animate([{background:'rgba(233,69,96,0.06)'},{background:'transparent'}],{duration:900});
    });
  }
});

