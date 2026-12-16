import questionBank from "./Questions.js"

const que = document.getElementById('question')
const option = document.querySelectorAll('.item')
const xyz = document.getElementById('xyz')
const para = document.getElementById('para');

let count = 1;

const subject = localStorage.getItem("subject");
let marks = 0;

let rowIndex;
let colIndex= 1;

para.textContent = `${count} of 5 Questions`


if(subject.trim() === questionBank[0][0]){
    rowIndex = 0;
    
    que.textContent = questionBank[rowIndex][colIndex].que;

    option[0].textContent = questionBank[rowIndex][colIndex].option[0]
    option[1].textContent = questionBank[rowIndex][colIndex].option[1]
    option[2].textContent = questionBank[rowIndex][colIndex].option[2]
    option[3].textContent = questionBank[rowIndex][colIndex].option[3]
}

if(subject.trim() === questionBank[1][0]){
    rowIndex = 1;
    
    que.textContent = questionBank[rowIndex][colIndex].que;

    option[0].textContent = questionBank[rowIndex][colIndex].option[0]
    option[1].textContent = questionBank[rowIndex][colIndex].option[1]
    option[2].textContent = questionBank[rowIndex][colIndex].option[2]
    option[3].textContent = questionBank[rowIndex][colIndex].option[3]
}

if(subject.trim() === questionBank[2][0]){
    rowIndex = 2;
    
    que.textContent = questionBank[rowIndex][colIndex].que;

    option[0].textContent = questionBank[rowIndex][colIndex].option[0]
    option[1].textContent = questionBank[rowIndex][colIndex].option[1]
    option[2].textContent = questionBank[rowIndex][colIndex].option[2]
    option[3].textContent = questionBank[rowIndex][colIndex].option[3]
}

if(subject.trim() === questionBank[3][0]){
    rowIndex = 3;
    
    que.textContent = questionBank[rowIndex][colIndex].que;

    option[0].textContent = questionBank[rowIndex][colIndex].option[0]
    option[1].textContent = questionBank[rowIndex][colIndex].option[1]
    option[2].textContent = questionBank[rowIndex][colIndex].option[2]
    option[3].textContent = questionBank[rowIndex][colIndex].option[3]
}


option.forEach((op)=>{
    op.onclick = ()=>{
        let temp = op.textContent
        if (temp.trim() === questionBank[rowIndex][colIndex].option[questionBank[rowIndex][colIndex].ans]){
            op.style.backgroundColor = "Green"
            marks = marks+10;
        }
        else{
            op.style.backgroundColor = "red"
        }
    }
})

xyz.addEventListener('click',()=>{

    if(colIndex === 5)
        return

    colIndex++;

    que.textContent = questionBank[rowIndex][colIndex].que;

    option[0].textContent = questionBank[rowIndex][colIndex].option[0]
    option[1].textContent = questionBank[rowIndex][colIndex].option[1]
    option[2].textContent = questionBank[rowIndex][colIndex].option[2]
    option[3].textContent = questionBank[rowIndex][colIndex].option[3]

    option.forEach((op)=>{
        op.style.backgroundColor = "#16b5a823";
    })

    count++;
    para.textContent = `${count} of 5 Questions`
});