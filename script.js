const board = document.getElementById('board');

let z = 1;

function createNote() {
  const el = document.createElement('div');
  el.className = 'note';
  
  el.innerHTML = `
    <div class="header"><button class="del">&times;</button></div>
    <textarea class="text" placeholder=""></textarea>
    <div class="resize"></div>
  `;

  
  el.querySelector('.del').addEventListener('click', () => el.remove());

  el.querySelector('.header').addEventListener('mousedown', e => {
   
    const stop = () => { 
      document.removeEventListener('mousemove', move); 
      document.removeEventListener('mouseup', stop); 
    };
    
    document.addEventListener('mousemove', move); 
    document.addEventListener('mouseup', stop);
  });


  board.appendChild(el);
}

document.getElementById('addBtn').addEventListener('click', createNote);
createNote();
