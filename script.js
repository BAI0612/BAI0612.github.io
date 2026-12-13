function 提示() {
    alert("2+3，3+4，4+5...6+7?");
}
function number() {

    var input = document.getElementById("answer").value;
    var resultBox = document.getElementById("result");

    if (input === "13") {
        resultBox.textContent = "🔥 bingo！这个回答出乎意料！";
    }
    else {
        resultBox.textContent = "🥲 no。这个答案差一点就对了。。。";
    }
}
