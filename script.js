// Simulación de datos de países, departamentos y ciudades
const paises = [
  { nombre: "Colombia", codigo: "CO", indicativo: "+57", bandera: "assets/flags/co.png", departamentos: [
    { nombre: "Cundinamarca", ciudades: ["Bogotá", "Soacha", "Chía"] },
    { nombre: "Antioquia", ciudades: ["Medellín", "Envigado", "Bello"] },
    { nombre: "Valle del Cauca", ciudades: ["Cali", "Palmira", "Buenaventura"] }
  ]},
  { nombre: "Argentina", codigo: "AR", indicativo: "+54", bandera: "assets/flags/ar.png", departamentos: [
    { nombre: "Buenos Aires", ciudades: ["Buenos Aires", "La Plata"] }
  ]},
  { nombre: "Brasil", codigo: "BR", indicativo: "+55", bandera: "assets/flags/br.png", departamentos: [
    { nombre: "São Paulo", ciudades: ["São Paulo", "Campinas"] }
  ]},
  { nombre: "Chile", codigo: "CL", indicativo: "+56", bandera: "assets/flags/cl.png", departamentos: [
    { nombre: "Región Metropolitana", ciudades: ["Santiago"] }
  ]},
  { nombre: "México", codigo: "MX", indicativo: "+52", bandera: "assets/flags/mx.png", departamentos: [
    { nombre: "Ciudad de México", ciudades: ["Ciudad de México"] }
  ]},
  { nombre: "Estados Unidos", codigo: "US", indicativo: "+1", bandera: "assets/flags/us.png", departamentos: [
    { nombre: "California", ciudades: ["Los Angeles", "San Francisco"] }
  ]},
  { nombre: "Canadá", codigo: "CA", indicativo: "+1", bandera: "assets/flags/ca.png", departamentos: [
    { nombre: "Ontario", ciudades: ["Toronto", "Ottawa"] }
  ]},
  { nombre: "España", codigo: "ES", indicativo: "+34", bandera: "assets/flags/es.png", departamentos: [
    { nombre: "Madrid", ciudades: ["Madrid"] }
  ]},
  { nombre: "Francia", codigo: "FR", indicativo: "+33", bandera: "assets/flags/fr.png", departamentos: [
    { nombre: "Île-de-France", ciudades: ["París"] }
  ]},
  { nombre: "Alemania", codigo: "DE", indicativo: "+49", bandera: "assets/flags/de.png", departamentos: [
    { nombre: "Baviera", ciudades: ["Múnich"] }
  ]},
  { nombre: "Italia", codigo: "IT", indicativo: "+39", bandera: "assets/flags/it.png", departamentos: [
    { nombre: "Lazio", ciudades: ["Roma"] }
  ]},
  { nombre: "Reino Unido", codigo: "GB", indicativo: "+44", bandera: "assets/flags/gb.png", departamentos: [
    { nombre: "Inglaterra", ciudades: ["Londres"] }
  ]}
];

// Programas y becas
const programas = [
  "Fondo Becas Ingresa",
  "Fondo General de Becas",
  "Becas Grupo Estudiantil – Javeriano Apoya Javeriano",
  "Becas Para Hijos de Egresados – Programa Regres",
  "Programa De Auxilios Educativos Hernando Gómez Otálora",
  "Escuela Javeriana de Gobierno y Ética Público",
  "Observatorio Fiscal Javeriano"
];

const becasFacultades = [
  "Facultad de Ciencias – Becas Maestrías",
  "Facultad de Ciencias Económicas y Administrativas – Beca Contadores Públicos Javerianos",
  "Facultad Ciencias Jurídicas – Beca Promoción de Abogados 1982",
  "Facultas Ciencias Jurídicas – Becas Mónica de Hart Promoción 1987",
  "Facultad de Estudios Ambientales y Rurales – Becas y Auxilios Económicos Ditter Mosquera",
  "Facultad de Medicina – Auxilios Educativos Padre Sergio Bernal, S.J.",
  "Facultad de Odontología – Becas Santa Apolonia",
  "Facultad de Ciencias Económicas y Administrativas – Javeriano Alguien Necesita De Ti",
  "Facultad de Teología – Apoyo Educativo Pedro Arrupe, S.J.",
  "Facultad de Comunicación y Lenguaje – Programa de Becas Facultad Comunicación y Lenguaje",
  "Otro"
];

// Estado del formulario
let datosDonante = {};
let programaSeleccionado = {};
let pasoActual = 2;

// Renderiza el formulario según el paso
function renderFormulario() {
  const cont = document.getElementById('formulario-donacion');
  cont.innerHTML = '';
  if (pasoActual === 1) renderPaso1(cont);
  if (pasoActual === 2) renderPaso2(cont);
  if (pasoActual === 3) renderPaso3(cont);
}

// Paso 1: Datos personales
function renderPaso1(cont) {
  cont.innerHTML = `
    <form id="form-paso1" class="mx-auto" style="max-width: 700px;">
      <div class="mb-3">
        <label class="form-label">Programa seleccionado</label>
        <input type="text" class="form-control" value="${programaSeleccionado.programa || programaSeleccionado.becaFacultad}" readonly>
      </div>
      <div class="row g-2">
        <div class="col-12">
          <label class="form-label">Monto de donación <span class="required-asterisk"> *</span></label>
          <input type="text" class="form-control input-sm" id="monto" placeholder="Monto a Donar Ejemplo: $ 100.000" value="${datosDonante.monto || ''}">
          <div class="form-text">El monto mínimo es $10.000 COP</div>
          <div class="error-msg" id="err-monto"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Tipo de Documento <span class="required-asterisk"> *</span></label>
          <select class="form-select input-sm" id="tipoDoc">
            <option value="">Selecciona...</option>
            <option${datosDonante.tipoDoc === 'Cédula de ciudadanía' ? ' selected' : ''}>Cédula de ciudadanía</option>
            <option${datosDonante.tipoDoc === 'Carnet diplomático' ? ' selected' : ''}>Carnet diplomático</option>
            <option${datosDonante.tipoDoc === 'Cédula de extranjería' ? ' selected' : ''}>Cédula de extranjería</option>
            <option${datosDonante.tipoDoc === 'Número de Identificación Tributaria' ? ' selected' : ''}>Número de Identificación Tributaria</option>
            <option${datosDonante.tipoDoc === 'Pasaporte' ? ' selected' : ''}>Pasaporte</option>
          </select>
          <div class="error-msg" id="err-tipoDoc"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Número de documento <span class="required-asterisk"> *</span></label>
          <input type="text" class="form-control input-sm" id="numDoc" value="${datosDonante.numDoc || ''}">
          <div class="error-msg" id="err-numDoc"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Nombres <span class="required-asterisk"> *</span></label>
          <input type="text" class="form-control input-sm" id="nombres" value="${datosDonante.nombres || ''}">
          <div class="error-msg" id="err-nombres"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Apellidos <span class="required-asterisk"> *</span></label>
          <input type="text" class="form-control input-sm" id="apellidos" value="${datosDonante.apellidos || ''}">
          <div class="error-msg" id="err-apellidos"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">País <span class="required-asterisk"> *</span></label>
          <select class="form-select input-sm" id="pais"></select>
          <div class="error-msg" id="err-pais"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Departamento <span class="required-asterisk"> *</span></label>
          <select class="form-select input-sm" id="departamento"></select>
          <div class="error-msg" id="err-departamento"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Ciudad <span class="required-asterisk"> *</span></label>
          <select class="form-select input-sm" id="ciudad"></select>
          <div class="error-msg" id="err-ciudad"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Dirección <span class="required-asterisk"> *</span></label>
          <input type="text" class="form-control input-sm" id="direccion" value="${datosDonante.direccion || ''}">
          <div class="error-msg" id="err-direccion"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Teléfono o WhatsApp <span class="required-asterisk"> *</span></label>
          <div class="input-group">
            <span class="input-group-text input-sm" id="indicativo"></span>
            <input type="tel" class="form-control input-sm" id="telefono" value="${datosDonante.telefono || ''}" placeholder="Ej: 3101234567">
          </div>
          <div class="error-msg" id="err-telefono"></div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Correo Electrónico <span class="required-asterisk"> *</span></label>
          <input type="email" class="form-control input-sm" id="email" value="${datosDonante.email || ''}">
          <div class="error-msg" id="err-email"></div>
        </div>

        <div class="col-md-12">
          <label class="form-label">¿El nombre del titular del medio de pago es diferente al registrado?<span class="required-asterisk"> *</span></label>
          <select class="form-select input-sm" id="titularDiferente">
            <option value="">Selecciona...</option>
            <option${datosDonante.titularDiferente === 'Si' ? ' selected' : ''}>Si</option>
            <option${datosDonante.titularDiferente === 'No' ? ' selected' : ''}>No</option>
          </select>
        </div>

        <div class="col-md-12">
          <label class="form-label">Nombre y Apellidos del titular del medio de pago <span class="required-asterisk">(Si la respuesta fue "SÍ") *</span></label>
          <input type="text" class="form-control input-sm" id="nombreTitular" value="${datosDonante.nombreTitular || ''}">
        </div>
      </div>

      <div class="form-check mt-3">
        <input class="form-check-input" type="checkbox" id="autorizacionPago" ${datosDonante.autorizacionPago ? 'checked' : ''}>
        <label class="form-check-label" for="autorizacionPago">
          Confirmo que cuento con la autorización expresa del titular del medio de pago para realizar esta donación.
        </label>
      </div>

      <div class="col-12 mt-3">
        <label class="form-label">Observaciones</label>
        <textarea class="form-control input-sm" id="observaciones" rows="1">${datosDonante.observaciones || ''}</textarea>
      </div><br>

      <div class="col-12 check-group">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="aceptaTerminos" ${datosDonante.aceptaTerminos ? 'checked' : ''}>
          <label class="form-check-label" for="aceptaTerminos">Acepto <a href="#" target="_blank">términos y condiciones</a> <span class="required-asterisk"> *</span></label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="aceptaDatos" ${datosDonante.aceptaDatos ? 'checked' : ''}>
          <label class="form-check-label" for="aceptaDatos">Acepto tratamiento de datos. <span class="required-asterisk"> *</span></label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="certificado" ${datosDonante.certificado ? 'checked' : ''}>
          <label class="form-check-label" for="certificado">Necesito certificado de donación</label>
        </div>
      </div>

      <div class="col-12">
        <button type="submit" class="btn btn-javeriana w-100 mt-2">Continúa tu Donación <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </form>
  `;

  // === Agregar formato de miles ===
  const montoInput = document.getElementById('monto');
  if (montoInput) {
    montoInput.addEventListener('input', function () {
      let valor = this.value.replace(/\D/g, '');
      valor = new Intl.NumberFormat('es-CO').format(valor);
      this.value = valor;
    });
  }

  cargarPaises();

  document.getElementById('form-paso1').onsubmit = validarPaso1;
}


// Paso 2: Selección de programa
function renderPaso2(cont) {
  cont.innerHTML = `
    <form id="form-paso2" class="mx-auto" style="max-width: 800px;">
      <div class="mb-3">
        <h4 class="mb-2" style="font-size:1.18rem; font-weight:700; color:#003366;">Selecciona el Programa al que Deseas Apoyar:</h4>
        <ul class="list-group mb-3" id="programas-list">
          ${programas.map(p => `
            <li class="list-group-item list-group-item-action programa-list-option d-flex justify-content-between align-items-center" data-programa="${p}" style="cursor:pointer; font-size:0.82rem; padding: 0.32rem 0.7rem; min-height:32px;">
              <span style="flex:1; white-space:normal;">${p}</span>
              <span class="checkmark" style="display:none; color:#003366; font-size:1.1em; margin-left:10px;">✔️</span>
            </li>
          `).join('')}
        </ul>
        <div class="error-msg" id="err-programa"></div>
      </div>
      <div class="mb-3">
        <h4 class="mb-2" style="font-size:1.18rem; font-weight:700; color:#003366;">Selecciona la Beca por Facultades que Deseas Apoyar:</h4>
        <ul class="list-group" id="becas-list">
          ${becasFacultades.map(b => `
            <li class="list-group-item list-group-item-action beca-list-option d-flex justify-content-between align-items-center" data-beca="${b}" style="cursor:pointer; font-size:0.82rem; padding: 0.32rem 0.7rem; min-height:32px;">
              <span style="flex:1; white-space:normal;">${b}</span>
              <span class="checkmark" style="display:none; color:#003366; font-size:1.1em; margin-left:10px;">✔️</span>
            </li>
          `).join('')}
        </ul>
        <div class="error-msg" id="err-becaFacultad"></div>
      </div>
      <div class="text-center mt-3">
        <button type="submit" class="btn btn-javeriana btn-lg px-5" style="font-size:0.95rem;">Continuar <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </form>
  `;

  // Estilos para resaltar la opción seleccionada y responsividad
  const style = document.createElement('style');
  style.textContent = `
    .list-group-item.selected {
      background-color: #003366 !important;
      color: #fff;
      font-weight: bold;
      border-color: #003366;
    }
    .list-group-item.selected .checkmark {
      display: inline !important;
    }
    .list-group-item .checkmark {
      display: none;
    }
    .list-group-item {
      font-size: 0.82rem;
      transition: background 0.2s, color 0.2s;
      padding-top: 0.32rem !important;
      padding-bottom: 0.32rem !important;
      min-height: 32px;
    }
    .list-group-item span[style*='flex:1'] {
      white-space: normal !important;
      word-break: break-word;
    }
    @media (max-width: 900px) {
      #form-paso2 { max-width: 99vw !important; }
      .titulo-principal { font-size: 1.15rem !important; }
      h4 { font-size: 1rem !important; }
    }
    @media (max-width: 600px) {
      #form-paso2 { max-width: 100vw !important; padding-left: 0.5rem; padding-right: 0.5rem; }
      .titulo-principal { font-size: 1rem !important; }
      h4 { font-size: 0.95rem !important; }
    }
  `;
  document.head.appendChild(style);

  // Agregar inputs ocultos para mantener los valores seleccionados
  const form = document.getElementById('form-paso2');
  const programaInput = document.createElement('input');
  programaInput.type = 'hidden';
  programaInput.id = 'programa';
  programaInput.name = 'programa';
  form.appendChild(programaInput);

  const becaInput = document.createElement('input');
  becaInput.type = 'hidden';
  becaInput.id = 'becaFacultad';
  becaInput.name = 'becaFacultad';
  form.appendChild(becaInput);

  // Lógica de selección única entre ambos grupos
  document.querySelectorAll('.programa-list-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.programa-list-option, .beca-list-option').forEach(opt => {
        opt.classList.remove('selected');
        opt.querySelector('.checkmark').style.display = 'none';
      });
      this.classList.add('selected');
      this.querySelector('.checkmark').style.display = 'inline';
      document.getElementById('programa').value = this.dataset.programa;
      document.getElementById('becaFacultad').value = '';
    });
  });
  document.querySelectorAll('.beca-list-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.programa-list-option, .beca-list-option').forEach(opt => {
        opt.classList.remove('selected');
        opt.querySelector('.checkmark').style.display = 'none';
      });
      this.classList.add('selected');
      this.querySelector('.checkmark').style.display = 'inline';
      document.getElementById('becaFacultad').value = this.dataset.beca;
      document.getElementById('programa').value = '';
    });
  });

  document.getElementById('form-paso2').onsubmit = validarPaso2;
}

// Paso 3: Confirmación y pago
function renderPaso3(cont) {
  cont.innerHTML = `
    <div class="mx-auto" style="max-width: 600px;">
      <div class="text-center mb-3">
        <h2 class="titulo-principal" style="color:#003366"><i class="fa-solid fa-credit-card"></i> ¡Confirma y realiza tu donación!</h2>
        <img src="assets/pago-donacion.jpg" alt="Pago Javeriana" style="max-width:120px; margin:10px auto; display:block;">
      </div>
      <div class="mb-3">
        <strong>Nombre:</strong> ${datosDonante.nombres} ${datosDonante.apellidos}<br>
        <strong>Identificación:</strong> ${datosDonante.tipoDoc} ${datosDonante.numDoc}<br>
        <strong>Descripción del programa:</strong> ${programaSeleccionado.programa} / ${programaSeleccionado.becaFacultad}<br>
        <strong>Donación:</strong> $${Number(datosDonante.monto).toLocaleString('es-CO')}
      </div>
      <div class="mb-3">
        <a href="#" target="_blank">Ver términos y condiciones</a>
      </div>
      <div class="alert alert-warning">
        <i class="fa-solid fa-exclamation-triangle"></i>
        Por favor asegurarse que su navegador tiene activa la opción de <b>"VENTANAS EMERGENTES"</b> para poder realizar el pago de forma correcta.
      </div>
      <div class="mb-3 text-muted" style="font-size:0.95em;">
        Tus datos personales serán utilizados para procesar tu pedido, apoyar tu donación y para fines descritos en nuestros <a href="#" target="_blank">Términos y Condiciones</a>.
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-javeriana flex-fill" onclick="alert('Simulación de pago con Wompi. Aquí iría la integración real.')">
          <i class="fa-brands fa-cc-visa"></i> Paga con Wompi
        </button>
        <button class="btn btn-secondary flex-fill" onclick="window.location.reload()">
          <i class="fa-solid fa-xmark"></i> Cancelar
        </button>
      </div>
    </div>
  `;
}

// Carga países y banderas
function cargarPaises() {
  const paisSel = document.getElementById('pais');
  paisSel.innerHTML = paises.map((p, i) =>
    `<option value="${i}" ${p.nombre === "Colombia" ? "selected" : ""}>${p.nombre}</option>`
  ).join('');
  cargarDepartamentos();
  paisSel.onchange = cargarDepartamentos;
}

// Carga departamentos según país
function cargarDepartamentos() {
  const paisIdx = document.getElementById('pais').value || 0;
  const depSel = document.getElementById('departamento');
  depSel.innerHTML = paises[paisIdx].departamentos.map((d, i) =>
    `<option value="${i}">${d.nombre}</option>`
  ).join('');
  cargarCiudades();
  depSel.onchange = cargarCiudades;
  cargarIndicativo();
}

// Carga ciudades según departamento
function cargarCiudades() {
  const paisIdx = document.getElementById('pais').value || 0;
  const depIdx = document.getElementById('departamento').value || 0;
  const ciudadSel = document.getElementById('ciudad');
  ciudadSel.innerHTML = paises[paisIdx].departamentos[depIdx].ciudades.map(c =>
    `<option>${c}</option>`
  ).join('');
}

// Carga indicativo y bandera
function cargarIndicativo() {
  const paisIdx = document.getElementById('pais').value || 0;
  const pais = paises[paisIdx];
  document.getElementById('indicativo').innerHTML =
    `<img src="${pais.bandera}" class="flag-icon"> ${pais.indicativo}`;
}

// Validación paso 1
function validarPaso1(e) {
  e.preventDefault();
  let ok = true;
  // Limpia errores
  ['monto','tipoDoc','numDoc','nombres','apellidos','pais','departamento','ciudad','direccion','telefono','email','terminos','datos'].forEach(id => {
    document.getElementById('err-'+id).innerText = '';
  });
  // Validaciones
  const monto = document.getElementById('monto').value;
  if (!monto || monto < 10000) {
    document.getElementById('err-monto').innerText = 'Por favor ingresa un monto válido (mínimo $10.000).';
    ok = false;
  }
  const tipoDoc = document.getElementById('tipoDoc').value;
  if (!tipoDoc) {
    document.getElementById('err-tipoDoc').innerText = 'Selecciona el tipo de documento.';
    ok = false;
  }
  const numDoc = document.getElementById('numDoc').value.trim();
  if (!numDoc) {
    document.getElementById('err-numDoc').innerText = 'Este campo es obligatorio.';
    ok = false;
  }
  const nombres = document.getElementById('nombres').value.trim();
  if (!nombres) {
    document.getElementById('err-nombres').innerText = 'Este campo es obligatorio.';
    ok = false;
  }
  const apellidos = document.getElementById('apellidos').value.trim();
  if (!apellidos) {
    document.getElementById('err-apellidos').innerText = 'Este campo es obligatorio.';
    ok = false;
  }
  const paisIdx = document.getElementById('pais').value;
  if (paisIdx === "") {
    document.getElementById('err-pais').innerText = 'Selecciona un país.';
    ok = false;
  }
  const depIdx = document.getElementById('departamento').value;
  if (depIdx === "") {
    document.getElementById('err-departamento').innerText = 'Selecciona un departamento.';
    ok = false;
  }
  const ciudad = document.getElementById('ciudad').value;
  if (!ciudad) {
    document.getElementById('err-ciudad').innerText = 'Selecciona una ciudad.';
    ok = false;
  }
  const direccion = document.getElementById('direccion').value.trim();
  if (!direccion) {
    document.getElementById('err-direccion').innerText = 'Este campo es obligatorio.';
    ok = false;
  }
  const telefono = document.getElementById('telefono').value.trim();
  if (!telefono) {
    document.getElementById('err-telefono').innerText = 'Este campo es obligatorio.';
    ok = false;
  }
  const email = document.getElementById('email').value.trim();
  if (!email || !/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(email)) {
    document.getElementById('err-email').innerText = 'Ingresa un correo válido.';
    ok = false;
  }
  if (!document.getElementById('aceptaTerminos').checked) {
    document.getElementById('err-terminos').innerText = 'Debes aceptar los términos y condiciones.';
    ok = false;
  }
  if (!document.getElementById('aceptaDatos').checked) {
    document.getElementById('err-datos').innerText = 'Debes aceptar el tratamiento de datos.';
    ok = false;
  }
  if (!ok) return false;
  // Guarda datos
  datosDonante = {
    monto, tipoDoc, numDoc, nombres, apellidos,
    pais: paises[paisIdx].nombre,
    departamento: paises[paisIdx].departamentos[depIdx].nombre,
    ciudad, direccion, telefono, email,
    observaciones: document.getElementById('observaciones').value.trim(),
    certificado: document.getElementById('certificado').checked
  };
  pasoActual = 3;
  renderFormulario();
}

// Validación paso 2
function validarPaso2(e) {
  e.preventDefault();
  const programa = document.getElementById('programa').value;
  const becaFacultad = document.getElementById('becaFacultad').value;
  let hayError = false;

  if (!programa && !becaFacultad) {
    document.getElementById('err-programa').textContent = 'Debes seleccionar un programa o una beca';
    document.getElementById('err-becaFacultad').textContent = 'Debes seleccionar un programa o una beca';
    hayError = true;
  } else {
    document.getElementById('err-programa').textContent = '';
    document.getElementById('err-becaFacultad').textContent = '';
  }

  if (!hayError) {
    programaSeleccionado = {
      programa: programa,
      becaFacultad: becaFacultad
    };
    pasoActual = 1;
  renderFormulario();
  }
}

// Inicializa
window.onload = renderFormulario;