let numer = 1;

function nastepnyObraz() {
    numer = numer + 1;
    if (numer > 3) {
        numer = 1;
    }
    
    document.getElementById('obraz').src = numer + ".jpg";
    document.getElementById('opis').innerHTML = "Obraz numer " + numer;
}

function poprzedniObraz() {
    numer = numer - 1;
    if (numer < 1) {
        numer = 3;
    }
 
    document.getElementById('obraz').src = numer + ".jpg";
    document.getElementById('opis').innerHTML = "Obraz numer " + numer;
}

function pokazImie() {

    let imie = document.getElementById('imie').value;
    let wynik = document.getElementById('wynik');
    
    if (imie === "") {
        wynik.innerHTML = "Wpisz imię!";
    } else {
        wynik.innerHTML = "Witaj, " + imie + "! Powodzenia na INF.03!";
    }
}

function ZmienKolor() {
    document.body.style.backgroundColor = 'lightblue';
    document.getElementById('ZmienKolor'); 
}