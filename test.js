// ============================================================
//  TEST CAVALERII TEMPLIERI — AJAX (Sarcina 14)
//  Întrebările se afișează pe rând, fiecare doar după
//  răspunsul la întrebarea precedentă (fetch din JSON).
// ============================================================

let intrebari = [];       // toate întrebările încărcate din JSON
let indexCurent = 0;      // indexul întrebării curente
let scor = 0;             // scorul acumulat

// ── 1. ÎNCĂRCAREA ÎNTREBĂRILOR PRIN AJAX ────────────────────
function incarcaIntrebari() {
    fetch('intrebari.json')
        .then(function(raspuns) {
            if (!raspuns.ok) {
                throw new Error('Nu s-a putut încărca intrebari.json');
            }
            return raspuns.json();
        })
        .then(function(date) {
            intrebari = date;
            document.getElementById('loading').style.display = 'none';
            document.getElementById('bloc-test').style.display = 'block';
            afiseazaIntrebare(indexCurent);
        })
        .catch(function(eroare) {
            document.getElementById('loading').innerHTML =
                '❌ Eroare la încărcarea întrebărilor: ' + eroare.message;
        });
}

// ── 2. AFIȘAREA UNEI ÎNTREBĂRI ───────────────────────────────
function afiseazaIntrebare(index) {
    var q = intrebari[index];

    // Progres
    var procent = (index / intrebari.length) * 100;
    document.getElementById('progres-bar').style.width = procent + '%';
    document.getElementById('numar-intrebare').textContent =
        'Întrebarea ' + (index + 1) + ' din ' + intrebari.length;

    // Textul întrebării
    document.getElementById('textul-intrebarii').textContent = q.intrebare;

    // Variantele de răspuns
    var container = document.getElementById('variante-container');
    container.innerHTML = '';
    q.variante.forEach(function(varianta, i) {
        var btn = document.createElement('button');
        btn.className = 'varianta';
        btn.textContent = varianta;
        btn.onclick = function() { verificaRaspuns(i, q.corect, q.explicatie); };
        container.appendChild(btn);
    });

    // Ascunde explicația și butonul "Următor"
    document.getElementById('explicatie-box').style.display = 'none';
    document.getElementById('btn-urmator').style.display = 'none';

    // Animație re-trigger
    var card = document.getElementById('card-intrebare');
    card.style.animation = 'none';
    card.offsetHeight; // reflow
    card.style.animation = 'slideIn 0.4s ease';
}

// ── 3. VERIFICAREA RĂSPUNSULUI ───────────────────────────────
function verificaRaspuns(indexAles, indexCorect, explicatie) {
    var butoane = document.querySelectorAll('.varianta');

    // Dezactivează toate butoanele
    butoane.forEach(function(btn) {
        btn.disabled = true;
    });

    // Colorare: verde = corect, roșu = greșit
    if (indexAles === indexCorect) {
        butoane[indexAles].classList.add('corect');
        scor++;
    } else {
        butoane[indexAles].classList.add('gresit');
        butoane[indexCorect].classList.add('corect');
    }

    // Afișează explicația
    var explicatieBox = document.getElementById('explicatie-box');
    explicatieBox.textContent = '📜 ' + explicatie;
    explicatieBox.style.display = 'block';

    // Afișează butonul "Următor" (sau "Finalizează")
    var btnUrmator = document.getElementById('btn-urmator');
    if (indexCurent < intrebari.length - 1) {
        btnUrmator.textContent = 'Următoarea întrebare →';
    } else {
        btnUrmator.textContent = 'Vezi rezultatul ✔';
    }
    btnUrmator.style.display = 'inline-block';
}

// ── 4. TRECEREA LA URMĂTOAREA ÎNTREBARE ─────────────────────
function urmatoareaIntrebare() {
    indexCurent++;
    if (indexCurent < intrebari.length) {
        afiseazaIntrebare(indexCurent);
    } else {
        afiseazaRezultat();
    }
}

// ── 5. ECRANUL FINAL CU SCORUL ──────────────────────────────
function afiseazaRezultat() {
    document.getElementById('bloc-test').style.display = 'none';

    var total = intrebari.length;
    var procent = Math.round((scor / total) * 100);

    document.getElementById('scor-mare').textContent = scor + ' / ' + total;
    document.getElementById('scor-text').textContent =
        'Ai răspuns corect la ' + procent + '% din întrebări.';

    var mesaj;
    if (procent === 100) {
        mesaj = '🏆 Extraordinar! Ești un adevărat expert în istoria Templierilor!';
    } else if (procent >= 70) {
        mesaj = '⚔️ Bine! Cunoști bine istoria acestui ordin misterios.';
    } else if (procent >= 40) {
        mesaj = '📖 Mai studiază! Cavalerii Templieri ascund multe secrete.';
    } else {
        mesaj = '🕯️ Începător. Citește mai mult despre istoria Templierilor!';
    }
    document.getElementById('mesaj-final').textContent = mesaj;

    document.getElementById('ecran-final').style.display = 'block';
}

// ── 6. RESTART TEST ─────────────────────────────────────────
function restartTest() {
    indexCurent = 0;
    scor = 0;
    document.getElementById('ecran-final').style.display = 'none';
    document.getElementById('bloc-test').style.display = 'block';
    afiseazaIntrebare(0);
}

// ── START ────────────────────────────────────────────────────
incarcaIntrebari();
