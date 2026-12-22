// Unit 3: Responsive Student Information Card
// Simple button to show or hide the student's skills list

const toggleSkillsBtn = document.getElementById("toggleSkillsBtn");
const skillsBox = document.getElementById("skillsBox");

toggleSkillsBtn.addEventListener("click", function () {
    if (skillsBox.hidden) {
        skillsBox.hidden = false;
        toggleSkillsBtn.textContent = "Hide Skills";
    } else {
        skillsBox.hidden = true;
        toggleSkillsBtn.textContent = "Show Skills";
    }
});
