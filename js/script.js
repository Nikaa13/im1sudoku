
// =========================================
// LIGHT / DARK MODE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.querySelector("#toggle-theme");

    if (!toggle) return;

    const saved = localStorage.getItem("theme") || "light";

    document.body.dataset.theme = saved;

    toggle.addEventListener("click", () => {

        const next =
            document.body.dataset.theme === "light"
                ? "dark"
                : "light";

        document.body.dataset.theme = next;

        localStorage.setItem("theme", next);

    });

});


// =========================================
// SUDOKU
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // Vorgegebene Zahlen
    // 0 bedeutet ein leeres Feld

    const sudoku = [
        [0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 5, 0, 1, 8, 0, 0, 0, 9],
        [0, 6, 9, 0, 5, 0, 0, 0, 3],
        [0, 0, 8, 3, 0, 1, 0, 0, 2],
        [0, 4, 0, 0, 0, 0, 0, 7, 0],
        [9, 0, 0, 7, 0, 8, 4, 0, 0],
        [5, 0, 0, 0, 2, 0, 9, 1, 0],
        [2, 0, 0, 0, 3, 4, 0, 6, 0],
        [0, 0, 0, 0, 1, 0, 0, 0, 0]
    ];

    const preview = document.querySelector("#preview");
    const board = document.querySelector("#board");

    let selectedCell = null;


    // =====================================
    // DEKORATIVES SUDOKU IM HEADER
    // =====================================

    if (preview) {

        sudoku.flat().forEach(number => {

            const cell = document.createElement("span");

            cell.classList.add("cell");

            if (number !== 0) {
                cell.textContent = number;
            }

            preview.appendChild(cell);

        });

    }


    // =====================================
    // SPIELBARES SUDOKU
    // =====================================

    if (!board) return;

    sudoku.flat().forEach(number => {

        const cell = document.createElement("button");

        cell.type = "button";

        cell.classList.add("cell");


        // Vorgegebene Zahlen

        if (number !== 0) {

            cell.textContent = number;

            cell.classList.add("fixed");

            cell.disabled = true;

        }


        // Bearbeitbare Felder

        else {

            cell.classList.add("editable");

            cell.addEventListener("click", () => {

                // Alte Markierung entfernen

                if (selectedCell) {
                    selectedCell.classList.remove("selected");
                }

                // Neues Feld auswählen

                selectedCell = cell;

                selectedCell.classList.add("selected");

            });

        }

        board.appendChild(cell);

    });


    // =====================================
    // ZAHL EINSETZEN
    // =====================================

    const numberButtons =
        document.querySelectorAll("#numbers [data-number]");

    numberButtons.forEach(button => {

        button.addEventListener("click", () => {

            if (!selectedCell) return;

            selectedCell.textContent = button.dataset.number;

        });

    });


    // =====================================
    // RADIERGUMMI
    // =====================================

    const eraser = document.querySelector("#eraser");

    if (eraser) {

        eraser.addEventListener("click", () => {

            if (!selectedCell) return;

            selectedCell.textContent = "";

        });

    }

});


// =========================================
// KONTAKTFORMULAR
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#contact-form");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        document.querySelector("#form-status").textContent =
            "Der E-Mail-Versand ist noch nicht eingerichtet.";

    });

});


/* =========================================
   SUDOKU – ERFOLGSMELDUNG UND NEUSTART
   ========================================= */

function checkSudoku() {

    const board = document.querySelector("#board");

    if (!board) return;

    const cells = board.querySelectorAll(".cell");

    if (cells.length !== 81) return;

    const values = Array.from(cells).map(cell =>
        Number(cell.textContent.trim())
    );

    // Prüfen, ob alle Felder ausgefüllt sind

    if (values.some(value => value < 1 || value > 9 || !Number.isInteger(value))) {
        return;
    }

    // Prüfen, ob die Zahlen 1 bis 9 vorkommen

    function isValid(group) {
        return new Set(group).size === 9;
    }

    // Zeilen überprüfen

    for (let row = 0; row < 9; row++) {

        const group = values.slice(row * 9, row * 9 + 9);

        if (!isValid(group)) return;
    }

    // Spalten überprüfen

    for (let col = 0; col < 9; col++) {

        const group = [];

        for (let row = 0; row < 9; row++) {
            group.push(values[row * 9 + col]);
        }

        if (!isValid(group)) return;
    }

    // 3 × 3 Blöcke überprüfen

    for (let row = 0; row < 9; row += 3) {

        for (let col = 0; col < 9; col += 3) {

            const group = [];

            for (let r = 0; r < 3; r++) {

                for (let c = 0; c < 3; c++) {

                    group.push(
                        values[(row + r) * 9 + col + c]
                    );
                }
            }

            if (!isValid(group)) return;
        }
    }

    // Erfolgsmeldung anzeigen

    alert("Gratulation! Du hast das Sudoku erfolgreich gelöst!");

    // Sudoku neu starten

    window.location.reload();
}


// Nach dem Einsetzen einer Zahl überprüfen

document.addEventListener("click", (event) => {

    if (event.target.closest("#numbers button")) {

        setTimeout(checkSudoku, 100);

    }

});
