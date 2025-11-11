

const dragItem = document.getElementById("project");
const dropZone = document.getElementById("dropzone");

dragItem.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text", dragItem.id);
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault(); // Required to allow dropping
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  const data = e.dataTransfer.getData("text");
  const element = document.getElementById(data);
  dropZone.appendChild(element);
});
