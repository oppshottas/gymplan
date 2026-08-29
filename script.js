const days = [
    "Måndag",
    "Tisdag",
    "Onsdag",
    "Torsdag",
    "Fredag",
    "Lördag",
    "Söndag"
];


// ================================
// HÄMTA SPARAD DATA
// ================================

let workouts =
    JSON.parse(localStorage.getItem("gymPlan")) || {};


// Skapa data för dagar som saknas
days.forEach(day => {

    if (!workouts[day]) {

        workouts[day] = {
            name: "",
            exercises: []
        };

    }

});


// ================================
// SPARA DATA
// ================================

function saveData() {

    localStorage.setItem(
        "gymPlan",
        JSON.stringify(workouts)
    );

}


// ================================
// STARTSIDAN
// ================================

function renderDays() {

    const container =
        document.getElementById("days-container");

    container.innerHTML = "";


    days.forEach(day => {

        const card =
            document.createElement("div");

        card.className = "day-card";


        const dayName =
            document.createElement("div");

        dayName.className = "day-name";

        dayName.textContent = day;


        const workout =
            document.createElement("div");

        workout.className = "day-workout";


        if (workouts[day].name) {

            workout.textContent =
                workouts[day].name;

        } else {

            workout.textContent =
                "Inget pass ännu";

        }


        card.appendChild(dayName);

        card.appendChild(workout);


        card.addEventListener(
            "click",
            () => openWorkout(day)
        );


        container.appendChild(card);

    });

}


// ================================
// ÖPPNA TRÄNINGSPASS
// ================================

let currentDay = null;


function openWorkout(day) {

    currentDay = day;


    document
        .getElementById("home-page")
        .classList.add("hidden");


    document
        .getElementById("workout-page")
        .classList.remove("hidden");


    document
        .getElementById("workout-day")
        .textContent = day;


    document
        .getElementById("workout-name")
        .value = workouts[day].name;


    renderExercises();

}


// ================================
// TILLBAKA TILL STARTSIDAN
// ================================

document
    .getElementById("back-button")
    .addEventListener("click", () => {

        document
            .getElementById("workout-page")
            .classList.add("hidden");


        document
            .getElementById("home-page")
            .classList.remove("hidden");


        renderDays();

    });


// ================================
// SPARA NAMNET PÅ PASSET
// ================================

document
    .getElementById("workout-name")
    .addEventListener("input", (event) => {

        if (!currentDay) {
            return;
        }


        workouts[currentDay].name =
            event.target.value;


        saveData();


        // Uppdatera startsidan
        renderDays();

    });


// ================================
// VISA ÖVNINGAR
// ================================

function renderExercises() {

    const list =
        document.getElementById("exercise-list");

    list.innerHTML = "";


    const exercises =
        workouts[currentDay].exercises;


    // Om inga övningar finns
    if (exercises.length === 0) {

        const emptyMessage =
            document.createElement("div");

        emptyMessage.className =
            "empty-message";

        emptyMessage.textContent =
            "Du har inte lagt till några övningar ännu.";

        list.appendChild(emptyMessage);

        return;

    }


    exercises.forEach((exercise, index) => {

        const card =
            document.createElement("div");

        card.className = "exercise-card";


        card.innerHTML = `

            <div class="exercise-title">
                ${escapeHTML(exercise.name)}
            </div>

            <div class="exercise-info">

                <div>
                    <span>Set</span>
                    <strong>${exercise.sets}</strong>
                </div>

                <div>
                    <span>Reps</span>
                    <strong>${exercise.reps}</strong>
                </div>

                <div>
                    <span>Kg</span>
                    <strong>${exercise.weight}</strong>
                </div>

            </div>


            <div class="exercise-buttons">

                <button
                    class="edit-button"
                    onclick="editExercise(${index})">

                    Redigera

                </button>


                <button
                    class="delete-button"
                    onclick="deleteExercise(${index})">

                    Ta bort

                </button>

            </div>

        `;


        list.appendChild(card);

    });

}


// ================================
// HTML-SÄKERHET
// ================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


// ================================
// ÖPPNA MODAL
// ================================

document
    .getElementById("add-exercise-button")
    .addEventListener("click", () => {

        openAddExerciseModal();

    });


// ================================
// NY ÖVNING
// ================================

function openAddExerciseModal() {

    clearExerciseForm();


    document
        .getElementById("exercise-modal")
        .classList.remove("hidden");


    document
        .getElementById("exercise-name")
        .focus();


    document
        .getElementById("save-exercise")
        .textContent =
        "Spara övning";


    delete document
        .getElementById("save-exercise")
        .dataset.editIndex;

}


// ================================
// STÄNG MODAL
// ================================

document
    .getElementById("close-modal")
    .addEventListener("click", () => {

        closeModal();

    });


function closeModal() {

    document
        .getElementById("exercise-modal")
        .classList.add("hidden");


    clearExerciseForm();

}


// ================================
// RENGÖR FORMULÄR
// ================================

function clearExerciseForm() {

    document
        .getElementById("exercise-name")
        .value = "";


    document
        .getElementById("exercise-sets")
        .value = "";


    document
        .getElementById("exercise-reps")
        .value = "";


    document
        .getElementById("exercise-weight")
        .value = "";

}


// ================================
// SPARA / REDIGERA ÖVNING
// ================================

document
    .getElementById("save-exercise")
    .addEventListener("click", () => {


        const name =
            document
                .getElementById("exercise-name")
                .value
                .trim();


        const sets =
            document
                .getElementById("exercise-sets")
                .value;


        const reps =
            document
                .getElementById("exercise-reps")
                .value;


        const weight =
            document
                .getElementById("exercise-weight")
                .value;


        // Kontrollera övningsnamn
        if (!name) {

            alert(
                "Skriv namnet på övningen."
            );

            return;

        }


        // Kontrollera set
        if (!sets || Number(sets) < 1) {

            alert(
                "Skriv hur många set du gör."
            );

            return;

        }


        // Kontrollera reps
        if (!reps || Number(reps) < 1) {

            alert(
                "Skriv hur många reps du gör."
            );

            return;

        }


        // Kg får vara 0
        if (
            weight === "" ||
            Number(weight) < 0
        ) {

            alert(
                "Skriv hur många kg du använder."
            );

            return;

        }


        const exercise = {

            name: name,

            sets: Number(sets),

            reps: Number(reps),

            weight: Number(weight)

        };


        const saveButton =
            document.getElementById(
                "save-exercise"
            );


        const editIndex =
            saveButton.dataset.editIndex;


        // ============================
        // REDIGERA
        // ============================

        if (editIndex !== undefined) {

            workouts[currentDay]
                .exercises[Number(editIndex)]
                = exercise;


            delete saveButton.dataset.editIndex;

        }


        // ============================
        // NY ÖVNING
        // ============================

        else {

            workouts[currentDay]
                .exercises
                .push(exercise);

        }


        saveData();

        renderExercises();

        closeModal();

    });


// ================================
// REDIGERA ÖVNING
// ================================

function editExercise(index) {

    const exercise =
        workouts[currentDay]
            .exercises[index];


    document
        .getElementById("exercise-name")
        .value = exercise.name;


    document
        .getElementById("exercise-sets")
        .value = exercise.sets;


    document
        .getElementById("exercise-reps")
        .value = exercise.reps;


    document
        .getElementById("exercise-weight")
        .value = exercise.weight;


    document
        .getElementById("save-exercise")
        .dataset.editIndex = index;


    document
        .getElementById("save-exercise")
        .textContent =
        "Spara ändringar";


    document
        .getElementById("exercise-modal")
        .classList
        .remove("hidden");


    document
        .getElementById("exercise-name")
        .focus();

}


// ================================
// TA BORT ÖVNING
// ================================

function deleteExercise(index) {

    const exercise =
        workouts[currentDay]
            .exercises[index];


    const confirmed =
        confirm(
            `Vill du ta bort "${exercise.name}"?`
        );


    if (!confirmed) {

        return;

    }


    workouts[currentDay]
        .exercises
        .splice(index, 1);


    saveData();

    renderExercises();

}


// ================================
// KLICKA UTANFÖR MODAL
// ================================

document
    .getElementById("exercise-modal")
    .addEventListener("click", (event) => {

        if (
            event.target.id ===
            "exercise-modal"
        ) {

            closeModal();

        }

    });


// ================================
// ESC FÖR ATT STÄNGA
// ================================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            const modal =
                document.getElementById(
                    "exercise-modal"
                );


            if (
                !modal.classList.contains(
                    "hidden"
                )
            ) {

                closeModal();

            }

        }

    }
);


// ================================
// STARTA APPEN
// ================================

saveData();

renderDays();

// ================================
// SERVICE WORKER
// ================================

if ("serviceWorker" in navigator) {

    window.addEventListener(
        "load",
        () => {

            navigator.serviceWorker
                .register("./sw.js")
                .then(() => {

                    console.log(
                        "Service Worker registrerad!"
                    );

                })
                .catch(error => {

                    console.error(
                        "Service Worker kunde inte registreras:",
                        error
                    );

                });

        }
    );

}