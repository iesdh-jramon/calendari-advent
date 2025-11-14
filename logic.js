/********************
 * REPTES MOLT FÀCILS (text/caràcters)
 ********************/
const EXERCICIS = [
    {id:1, title:"Longitud", fn:"ex1_len", desc:"Retorna la longitud del text.", inputs:[{name:"text", ph:"Text…"}], examples:[["hola",4]]},
    {id:2, title:"Primer caràcter", fn:"ex2_first", desc:"Retorna el primer caràcter (o cadena buida si no n'hi ha).", inputs:[{name:"text", ph:"Text…"}], examples:[["sol","s"],["",""]]},
    {id:3, title:"Últim caràcter", fn:"ex3_last", desc:"Retorna l'últim caràcter (o cadena buida).", inputs:[{name:"text", ph:"Text…"}], examples:[["neu","u"],["",""]]},
    {id:4, title:"A majúscules", fn:"ex4_upper", desc:"Converteix a majúscules.", inputs:[{name:"text", ph:"Text…"}], examples:[["hola","HOLA"]]},
    {id:5, title:"A minúscules", fn:"ex5_lower", desc:"Converteix a minúscules.", inputs:[{name:"text", ph:"Text…"}], examples:[["HOLA","hola"]]},
    {id:6, title:"Inclou subcadena?", fn:"ex6_includes", desc:"Retorna true/false si conté la subcadena.", inputs:[{name:"text", ph:"Text…"},{name:"needle", ph:"A cercar…"}], examples:[["banana","na",true],["banana","xy",false]]},
    {id:7, title:"Comença amb…?", fn:"ex7_starts", desc:"True/false si comença amb prefix.", inputs:[{name:"text", ph:"Text…"},{name:"prefix", ph:"Prefix…"}], examples:[["hello","he",true]]},
    {id:8, title:"Acaba amb…?", fn:"ex8_ends", desc:"True/false si acaba amb sufix.", inputs:[{name:"text", ph:"Text…"},{name:"sufix", ph:"Sufix…"}], examples:[["photo.jpg",".jpg",true]]},
    {id:9, title:"Posició (indexOf)", fn:"ex9_indexOf", desc:"Retorna la primera posició o -1.", inputs:[{name:"text", ph:"Text…"},{name:"needle", ph:"A cercar…"}], examples:[["banana","na",2]]},
    {id:10, title:"Última posició", fn:"ex10_lastIndexOf", desc:"Retorna l'última posició o -1.", inputs:[{name:"text", ph:"Text…"},{name:"needle", ph:"A cercar…"}], examples:[["banana","na",4]]},
    {id:11, title:"Repetir n cops", fn:"ex11_repeat", desc:"Repeteix el text n vegades.", inputs:[{name:"text", ph:"ha"},{name:"n", type:"number", value:3, min:0, max:20}], examples:[["ha",3,"hahaha"]]},
    {id:12, title:"Comptar 'a'", fn:"ex12_countA", desc:"Quantes 'a' (minúscules) hi ha?", inputs:[{name:"text", ph:"banana"}], examples:[["banana",3]]},
    {id:13, title:"Substitueix espais per -", fn:"ex13_dash", desc:"Canvia els espais per guions.", inputs:[{name:"text", ph:"hola món"}], examples:[["hola món","hola-món"]]},
    {id:14, title:"Treure espais", fn:"ex14_noSpaces", desc:"Elimina tots els espais.", inputs:[{name:"text", ph:"a b c"}], examples:[["a b c","abc"]]},
    {id:15, title:"Trim (netejar extrems)", fn:"ex15_trim", desc:"Elimina espais al principi i final.", inputs:[{name:"text", ph:"  hola  "}], examples:[["  hola  ","hola"]]},
    {id:16, title:"Primers N", fn:"ex16_firstN", desc:"Retorna els primers N caràcters.", inputs:[{name:"text", ph:"Text…"},{name:"n", type:"number", value:3, min:0, max:100}], examples:[["hola",2,"ho"]]},
    {id:17, title:"Últims N", fn:"ex17_lastN", desc:"Retorna els últims N caràcters.", inputs:[{name:"text", ph:"Text…"},{name:"n", type:"number", value:3, min:0, max:100}], examples:[["hola",2,"la"]]},
    {id:18, title:"Entre parèntesis", fn:"ex18_between", desc:"Extreu el text entre ( i ).", inputs:[{name:"text", ph:"ex: Hola (món)!"}], examples:[["Hola (món)!","món"]]},
    {id:19, title:"Canvi de maj./min.", fn:"ex19_swap", desc:"Canvia majúscules per minúscules i viceversa.", inputs:[{name:"text", ph:"HoLa"}], examples:[["HoLa","hOlA"]]},
    {id:20, title:"Afegir !", fn:"ex20_bang", desc:"Afegeix un signe d'exclamació al final.", inputs:[{name:"text", ph:"Text…"}], examples:[["hola","hola!"]]},
    {id:21, title:"Nom complet", fn:"ex21_fullname", desc:"Uneix nom i cognom amb un espai.", inputs:[{name:"nom", ph:"Ada"},{name:"cognom", ph:"Lovelace"}], examples:[["Ada","Lovelace","Ada Lovelace"]]},
    {id:22, title:"Salutació", fn:"ex22_hello", desc:"Retorna 'Hola, NOM!'.", inputs:[{name:"nom", ph:"Ada"}], examples:[["Ada","Hola, Ada!"]]},
    {id:23, title:"Inicials simples", fn:"ex23_initials", desc:"Inicials de nom i cognom (A.L.)", inputs:[{name:"text", ph:"Ada Lovelace"}], examples:[["Ada Lovelace","A.L."]]},
    {id:24, title:"Invertir text", fn:"ex24_reverse", desc:"Text al revés.", inputs:[{name:"text", ph:"Text…"}], examples:[["hola","aloh"]]},
];

/********************
 * RENDER DE TARGETES
 ********************/
const grid = document.getElementById('grid');
const frag = document.createDocumentFragment();

for(const ex of EXERCICIS){
    const card = document.createElement('section');
    card.className = 'card';
    card.innerHTML = `
    <header>
      <span class="chip">Dia ${ex.id}</span>
      <div class="title">${ex.title}</div>
    </header>
    <div class="desc">${ex.desc}</div>
    <div class="io" data-ex="${ex.id}">
      ${ex.inputs.map(renderInput).join('')}
    </div>
    <div class="actions">
      <button class="btn state warn" data-run="${ex.id}" id="btn-${ex.id}">Executa (pendent)</button>
      <button class="btn ghost" data-clear="${ex.id}">Neteja</button>
    </div>
    <div class="out" id="out-${ex.id}"><pre>—</pre></div>
    <details>
      <summary>Pista & exemples</summary>
      <div class="desc">
        <strong>Funció:</strong> <code>${ex.fn}(…)</code><br>
        <strong>Exemples:</strong>
        <ul>
          ${ex.examples.map(e => `<li><code>${formatExample(e)}</code></li>`).join('')}
        </ul>
      </div>
    </details>
  `;
    frag.appendChild(card);
}

grid.appendChild(frag);

function renderInput(inp){
    const type = inp.type || 'text';
    const extra = [
        inp.min!=null?`min="${inp.min}"`:'' ,
        inp.max!=null?`max="${inp.max}"`:'' ,
        inp.value!=null?`value="${inp.value}"`:''
    ].filter(Boolean).join(' ');
    return `<label>${inp.name || ''}<input ${extra} type="${type}" data-arg="${inp.name}" placeholder="${inp.ph||''}"></label>`;
}

function formatExample(example){
    return JSON.stringify(example).replaceAll('"','\"');
}

/********************
 * BOTONS + ESTATS
 ********************/
document.querySelectorAll('[data-run]').forEach(btn=>{
    btn.addEventListener('click', ()=> runExercise(+btn.dataset.run, true));
});

document.querySelectorAll('[data-clear]').forEach(btn=>{
    btn.addEventListener('click', ()=> setOutput(btn.dataset.clear, '—'));
});

document.getElementById('runAll').addEventListener('click', ()=>{
    EXERCICIS.forEach(ex=> runExercise(ex.id, false));
});

document.getElementById('resetAll').addEventListener('click', ()=>{
    document.querySelectorAll('.out pre').forEach(p=> p.textContent='—');
    EXERCICIS.forEach(ex=> setButtonState(ex.id, 'warn', 'Executa (pendent)'));
});

// estat inicial
EXERCICIS.forEach(ex=> updateStatus(ex.id));

/********************
 * EXECUCIÓ + TESTS
 ********************/
function runExercise(id, fromUser){
    const ex = EXERCICIS.find(e=>e.id===id);
    const container = document.querySelector(`.io[data-ex="${id}"]`);
    const args = [...container.querySelectorAll('[data-arg]')].map(el=>{
        return el.type === 'number' ? Number(el.value) : el.value;
    });

    const fn = window[ex.fn];
    if(typeof fn !== 'function'){
        if(fromUser) setOutput(id, '⚠️ Encara no heu creat la funció.');
        setButtonState(id, 'warn', 'Executa (pendent)');
        return;
    }

    // Prova amb els valors actuals introduïts a la targeta
    try{
        const result = fn.apply(null, args);
        setOutput(id, pretty(result));
    }catch(err){
        setOutput(id, `❌ Error: ${err.message}`);
    }

    // Auto-tests amb exemples predefinits
    const passed = checkExamples(ex.fn, ex.examples);
    if(passed === true){
        setButtonState(id, 'ok', 'Passa ✅');
    }else if(passed === false){
        setButtonState(id, 'err', 'Falla ❌');
    }else{
        setButtonState(id, 'warn', 'Executa (pendent)');
    }
}

function updateStatus(id){
    const ex = EXERCICIS.find(e=>e.id===id);
    const exists = typeof window[ex.fn] === 'function';
    if(!exists){
        setButtonState(id, 'warn', 'Executa (pendent)');
        return;
    }
    const passed = checkExamples(ex.fn, ex.examples);
    if(passed === true) setButtonState(id, 'ok', 'Passa ✅');
    else if(passed === false) setButtonState(id, 'err', 'Falla ❌');
    else setButtonState(id, 'warn', 'Executa (pendent)');
}

function setButtonState(id, state, label){
    const btn = document.getElementById(`btn-${id}`);
    if(!btn) return;
    btn.classList.remove('ok','warn','err');
    btn.classList.add(state);
    btn.textContent = label;
}

function checkExamples(fnName, examples){
    const fn = window[fnName];
    if(typeof fn !== 'function') return null;
    try{
        for(const ex of examples){
            const args = ex.slice(0, ex.length - 1);
            const expected = ex[ex.length - 1];
            const got = fn.apply(null, args);
            if(!deepEqual(got, expected)) return false;
        }
        return true;
    }catch(_){
        return false;
    }
}

function deepEqual(a,b){
    return JSON.stringify(a) === JSON.stringify(b);
}

function setOutput(id, text){
    const out = document.getElementById(`out-${id}`).querySelector('pre');
    out.textContent = typeof text === 'string' ? text : String(text);
}

function pretty(x){
    if(typeof x === 'object') return JSON.stringify(x, null, 2);
    return String(x);
}
