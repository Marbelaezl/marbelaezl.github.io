var educationPlusBtn = document.getElementById("education_plus"),
    educationLessBtn = document.getElementById("education_minus");

var education2 = document.getElementsByClassName("edu-level-2"),
    education3 = document.getElementsByClassName("edu-level-3"),
    education4 = document.getElementsByClassName("edu-level-4");


var educationLevelView = document.getElementById("education_level");
var educationLevel = 1;
const maxEducationLevel = 4;


function updateEducation() {
    var educationLevelText = '<b> EDUCATION ( ' + educationLevel.toString() + ' / ' + maxEducationLevel.toString() + ' ) </b>'
    educationLevelView.innerHTML = educationLevelText;
    var  invis, flexArr, inlineArr;
    if (educationLevel == 1) {
        invis = [...education2, ...education3,...education4];
        flexArr = [];
        inlineArr = [];
    }
    if (educationLevel == 2) {
        invis = [...education3,...education4];
        flexArr = [...education2];
        inlineArr = [];
    }
    if (educationLevel == 3) {
        invis = [...education4];
        flexArr = [...education2];
        inlineArr = [...education3];
    }
    if (educationLevel == 4) {
        invis = [];
        flexArr = [...education2];
        inlineArr = [...education3, ...education4];
    }
    for (let item of invis) {
        item.style.display = 'none';
    }
    for (let item of flexArr) {
        item.style.display = 'flex';
    }
    for (let item of inlineArr) {
        item.style.display = 'inline';
    }
}

educationPlusBtn.addEventListener("click", function (event) {
    if (educationLevel >= maxEducationLevel) {
        educationLevel = maxEducationLevel;
    }
    else {
        educationLevel += 1;
    }
    updateEducation();

});

educationLessBtn.addEventListener("click", function (event) {
    if (educationLevel <= 1) {
        educationLevel = 1;
    }
    else {
        educationLevel -= 1;
    }
    updateEducation();

});