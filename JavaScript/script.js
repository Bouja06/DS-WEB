function verifierQuiz() {
    var score = 0;
    var erreurs = "";
    
    var f = document.forms["quizForm"];

    if (f.q1.value == "b") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q1 : Faux (C'est HTML)</p>";
    }
    if (f.q2.value == "b") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q2 : Faux (C'est CSS)</p>";
    }
    if (f.q3.value == "c") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q3 : Faux (C'est la RAM)</p>";
    }
    if (f.q4.value == "b") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q4 : Faux (Port 80)</p>";
    }
    if (f.q5.value == "a") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q5 : Faux (SQL = Structured Query Language)</p>";
    }
    if (f.q6.value == "b") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q6 : Faux (HTTPS est le protocole sécurisé)</p>";
    }
    if (f.q7.value == "b") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q7 : Faux (Linux est open source)</p>";
    }
    if (f.q8.value == "a") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q8 : Faux (Un pare-feu protège le réseau)</p>";
    }
    if (f.q9.value == "c") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q9 : Faux (JavaScript s'exécute dans le navigateur)</p>";
    }
    if (f.q10.value == "a") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q10 : Faux (CPU = Central Processing Unit)</p>";
    }
    if (f.q11.value == "a") {
        score = score + 1;
    } else {
        erreurs = erreurs + "<p>Q11 : Faux (Git est l'outil de versionnement)</p>";
    }
    var zone = document.getElementById("zoneResultat");
    zone.style.display = "block";

    if (score == 11) {
        zone.className = "resultat-box success";
        zone.innerHTML = "<h2>Bravo ! " + score + "/11</h2><p>Parfait !</p>";
    } else {
        zone.className = "resultat-box error";
        zone.innerHTML = "<h2>Note : " + score + "/11</h2>" + erreurs;
    }

    return false;
}
