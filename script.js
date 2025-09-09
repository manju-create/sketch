const container = document.getElementById('container');
const reset=document.getElementById('number');
const gridSize = 16; // 16x16 grid

 
function creategrid(size){
  container.innerHTML = '';
  const squareSize = 960 / size;


for (let i = 0; i < size*size; i++) {
  const square = document.createElement('div');
  square.style.width = `${squareSize}px`;
  square.style.height = `${squareSize}px`;
  square.style.border = '1px solid #eee'; 



square.addEventListener('mouseover', () => {
  r=Math.floor(Math.random()*256);
  g=Math.floor(Math.random()*256);
  b=Math.floor(Math.random()*256);
  square.style.backgroundColor = `rgb(${r},${g},${b})`;

});
container.appendChild(square);
}
}

creategrid(gridSize);


reset.addEventListener('click', () => {
  let Size = prompt("Enter new grid size (max 100):");
   Size = parseInt(Size);
   


creategrid(Size);
  
  });

  