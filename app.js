const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="task" placeholder="Task" /><button id="add">Add</button><div class="board"><div class="list" id="todo"><b>To Do</b></div><div class="list" id="doing"><b>Doing</b></div><div class="list" id="done"><b>Done</b></div></div>';
function mk(text){const d=document.createElement('div');d.className='card';d.textContent=text;d.onclick=()=>{const p=d.parentElement.id;document.getElementById(p==='todo'?'doing':p==='doing'?'done':'todo').appendChild(d);sum();};return d;}
function sum(){const c=id=>document.querySelectorAll('#'+id+' .card').length;out.textContent=`todo=${c('todo')} doing=${c('doing')} done=${c('done')}`;}
ui.onclick=e=>{if(e.target.id==='add'){const v=document.getElementById('task').value.trim();if(!v)return;document.getElementById('todo').appendChild(mk(v));document.getElementById('task').value='';sum();}};sum();
