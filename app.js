var ul = document.getElementById('to')

function todo() {
    // console.log('todo') 
    var input =document.getElementById('inp')
    // console.log(input.V)
    var li =document.createElement('li')
    li.innerHTML = input.value
    // ul.append
    ul.appendChild(li);
    var dltbtn =document.createElement('button');
    dltbtn.innerHTML ='Delete'
    li.appendChild(dltbtn);

    dltbtn.addEventListener('click',function (){
    dlt(this);
    })
    var edite =document.createElement('button')
    edite.innerHTML='Edit'
    li.appendChild(edite)

    edite.addEventListener('click',function () {
        edite(this);
    })
}
   function dlt(e) {
  e.parenetNode.remove()
   }

   function edite(e) {
    var oldValue =e.parenetNode.FistChilde.nodeValue;
    var newValue = prompt('new Value',oldValue)
    e.parenetNode.firestChild.nodeValue =newValue;
   }

// todo();