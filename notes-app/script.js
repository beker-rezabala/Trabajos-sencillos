const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

addNoteBtn.addEventListener("click", addNote);
renderNotes();

function addNote() {
  if (!titleInput.value || !contentInput.value) return;

  notes.push({
    title: titleInput.value,
    content: contentInput.value
  });

  localStorage.setItem("notes", JSON.stringify(notes));

  titleInput.value = "";
  contentInput.value = "";
  renderNotes();
}

function renderNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="deleteNote(${index})">Eliminar</button>
    `;

    notesList.appendChild(div);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}
