var timer = 60;
var score = 0;
var hitrun = 0;

function makeBubble() {
    var clutter = "";

    for (var i = 1; i <= 168; i++) {
        var run = Math.floor(Math.random() * 10)
        clutter += `<div class="bubble">${run}</div>`;
    }


    document.querySelector("#pbtm").innerHTML = clutter;
}

function runtimer() {
    var timerInt = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector("#timerval").textContent = timer;
        }
        else {
            clearInterval(timerInt);
            document.querySelector("#pbtm").innerHTML = `<h1>Game Over!</h1>`;
        }
    }, 1000);
}

function getNewHit() {
    hitrun = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitrun;
}

function inceasseScore() {
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

document.querySelector("#pbtm")
    .addEventListener("click", function (dets) {
        var clicknum = Number(dets.target.textContent);
        if (clicknum === hitrun) {
            inceasseScore();
            makeBubble();
            getNewHit();
        }

    });

runtimer();
makeBubble();
getNewHit();
