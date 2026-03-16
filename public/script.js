let habits = [];

function addHabit() {

let input = document.getElementById("habitInput");
let name = input.value.trim();

if(name === "") return;

let habit = {
name: name,
streak: 0,
completedToday: false
};

habits.push(habit);

input.value = "";

renderHabits();

updateStats();

}

function renderHabits(){

let list = document.getElementById("habitList");

list.innerHTML = "";

habits.forEach((habit,index)=>{

let div = document.createElement("div");
div.className = "habit";

div.innerHTML = `
<div>
<strong>${habit.name}</strong>
<span class="streak">🔥 ${habit.streak} day streak</span>
</div>

<div class="actions">

<button onclick="completeHabit(${index})">✔</button>

<button onclick="deleteHabit(${index})">🗑</button>

</div>
`;

list.appendChild(div);

});

}

function completeHabit(index){

let habit = habits[index];

if(!habit.completedToday){

habit.streak++;

habit.completedToday = true;

}

renderHabits();

updateStats();

}

function deleteHabit(index){

habits.splice(index,1);

renderHabits();

updateStats();

}

function updateStats(){

let totalHabits = habits.length;

let longest = 0;

let completed = 0;

habits.forEach(habit=>{

if(habit.streak > longest){

longest = habit.streak;

}

if(habit.completedToday){

completed++;

}

});

document.getElementById("longestStreak").innerText = longest;

document.getElementById("totalHabits").innerText = totalHabits;

document.getElementById("completedToday").innerText = completed;

}