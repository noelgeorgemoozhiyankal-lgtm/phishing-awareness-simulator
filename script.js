function checkAnswers() {

    let score = 0;

    if(document.getElementById("sender").checked)
        score++;

    if(document.getElementById("urgent").checked)
        score++;

    if(document.getElementById("link").checked)
        score++;

    document.getElementById("result").innerHTML =
        "Score: " + score + "/3";

}
