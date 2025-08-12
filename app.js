
// ==== Data model for MMSE items (grouped) ====
const MMSE_SECTIONS = [
  { name: "Orientación - Tiempo (5)", items: [
      "¿En qué año estamos?", "¿En qué estación?", "¿En qué mes?",
      "¿Qué día del mes?", "¿Qué día de la semana?"
    ]},
  { name: "Orientación - Lugar (5)", items: [
      "¿En qué país estamos?", "¿En qué región/ciudad?",
      "¿En qué comuna o barrio?", "¿En qué lugar (clínica/casa)?",
      "¿En qué piso/sala?"
    ]},
  { name: "Registro (3)", items: [
      "Nombrar y repetir 3 palabras (1 punto por cada una recordada) — registro inmediato (anota o marca por cada correcta)",
      "Palabra 2 correcta",
      "Palabra 3 correcta"
    ], note: "En la práctica se dictan 3 palabras; aquí se marca el registro inmediato."},
  { name: "Atención y cálculo (5)", items: [
      "Restar 7 consecutivamente desde 100 (contar 5 aciertos)",
      "Acierto 2", "Acierto 3","Acierto 4","Acierto 5"
    ], note: "Alternativa: deletrear una palabra al revés (criterio según protocolo)."},
  { name: "Recuerdo (3)", items: [
      "Recuerdo 1 de las 3 palabras","Recuerdo 2","Recuerdo 3"
    ]},
  { name: "Lenguaje y construcción (9)", items: [
      "Nombrar objeto 1", "Nombrar objeto 2",
      "Repetir una frase", "Órdenes de 3 pasos — paso 1",
      "Órdenes — paso 2","Órdenes — paso 3",
      "Leer y obedecer 'Cierra los ojos'",
      "Escribir una frase con sentido",
      "Copiar dibujo (dos pentágonos superpuestos)"
    ]}
];

// Build UI
const grid = document.getElementById('form-grid');
let currentIndex = 0;
let inputs = [];

function buildForm(){
  grid.innerHTML='';
  inputs = [];
  let idx = 0;
  MMSE_SECTIONS.forEach(section => {
    const box = document.createElement('div');
    box.className = 'item';
    const title = document.createElement('label');
    title.textContent = section.name;
    box.appendChild(title);

    if(section.note){
      const small = document.createElement('div');
      small.className = 'helper';
      small.textContent = section.note;
      box.appendChild(small);
    }

    section.items.forEach((q)=>{
      const row = document.createElement('div');
      row.className = 'answers';

      const lab = document.createElement('div');
      lab.className = 'helper';
      lab.style.minWidth = '16px';
      lab.textContent = (++idx).toString().padStart(2,'0');
      row.appendChild(lab);

      const btn1 = document.createElement('button');
      btn1.type='button'; btn1.textContent='✔ Correcto (1)'; btn1.dataset.value='1';
      const btn0 = document.createElement('button');
      btn0.type='button'; btn0.textContent='✖ Incorrecto (0)'; btn0.dataset.value='0';

      const out = document.createElement('span');
      out.className='pill'; out.textContent='—'; out.style.marginLeft='8px';

      btn1.addEventListener('click',()=>{ out.textContent='1'; out.className='pill ok'; out.dataset.score='1'; updateScore(); });
      btn0.addEventListener('click',()=>{ out.textContent='0'; out.className='pill bad'; out.dataset.score='0'; updateScore(); });

      row.appendChild(btn1); row.appendChild(btn0); row.appendChild(out);
      box.appendChild(row);
      inputs.push(out);
    });

    grid.appendChild(box);
  });
  document.getElementById('max').textContent = inputs.length.toString();
}

buildForm();

// Scoring
function totalScore(){
  return inputs.reduce((acc,el)=> acc + (parseInt(el.dataset.score||'0')), 0);
}
function updateScore(){
  const s = totalScore();
  const max = inputs.length;
  document.getElementById('score').textContent = s;
  const fill = document.getElementById('scorefill');
  fill.style.width = ((s/max)*100).toFixed(1)+'%';
  // Badge
  const thrN = parseInt(document.getElementById('thr-normal').value || '30');
  const thrB = parseInt(document.getElementById('thr-border').value || '24');
  const thrM = parseInt(document.getElementById('thr-moderate').value || '18');
  const thrS = parseInt(document.getElementById('thr-severe').value || '0');
  const badge = document.getElementById('badge');
  let label='—', cls='pill';
  if(s >= thrB){ label='Normal / Dentro de rango configurado'; cls='pill ok'; }
  else if(s >= thrM){ label='Límite / Observación'; cls='pill warn'; }
  else { label='Bajo / Derivar o ampliar estudio'; cls='pill bad'; }
  badge.className = cls; badge.textContent = label;
}
updateScore();

// Keyboard shortcuts: 1 (correct), 0 (incorrect), S (save JSON)
document.addEventListener('keydown',(e)=>{
  if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
  if(e.key==='1'){ setCurrent(1); }
  if(e.key==='0'){ setCurrent(0); }
  if(e.key.toLowerCase()==='s'){ exportJSON(); }
});
function setCurrent(val){
  const el = inputs[currentIndex];
  if(!el) return;
  el.dataset.score = String(val);
  el.textContent = String(val);
  el.className = 'pill ' + (val? 'ok':'bad');
  updateScore();
  currentIndex = Math.min(currentIndex+1, inputs.length-1);
}

// Toolbar actions
document.getElementById('btn-print').onclick = ()=> window.print();
document.getElementById('btn-new').onclick = ()=>{ buildForm(); updateScore(); currentIndex=0; document.getElementById('patient').value=''; };

function exportJSON(){
  const payload = {
    patient: document.getElementById('patient').value || null,
    date: new Date().toISOString(),
    max: inputs.length,
    scores: inputs.map(el=> parseInt(el.dataset.score||'0')),
    thresholds: {
      normal: parseInt(document.getElementById('thr-normal').value||'30'),
      border: parseInt(document.getElementById('thr-border').value||'24'),
      moderate: parseInt(document.getElementById('thr-moderate').value||'18'),
      severe: parseInt(document.getElementById('thr-severe').value||'0'),
    }
  };
  const blob = new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const name = `mmsepro_${(payload.patient||'paciente').replace(/\s+/g,'_')}_${new Date().toISOString().slice(0,10)}.json`;
  a.download = name;
  a.click();
}
document.getElementById('btn-export').onclick = exportJSON;

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Auto-update on thresholds change
['thr-normal','thr-border','thr-moderate','thr-severe'].forEach(id=>{
  document.getElementById(id).addEventListener('input', updateScore);
});
