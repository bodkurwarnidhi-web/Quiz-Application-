const items = document.querySelectorAll('.item');
const btn = document.getElementById('nextBtn');

let subject = "";

items.forEach((item)=>{

    item.onclick = function () {
        items.forEach((ele)=>{
            ele.classList.remove('selected');
            ele.children[0].style.display = "none";
        });
        item.classList.add('selected');
        item.children[0].style.display = "inline";
        subject = item.textContent;
    };

});

btn.addEventListener('click',()=>{
    

    if(subject.trim() === "Programming"){
        localStorage.setItem("subject", subject);
        window.location.href = "exam.html";
    }
    else if(subject.trim() === "Mathematics"){
        localStorage.setItem("subject", subject);
        window.location.href = "exam.html";
    }
    else if(subject.trim() === "GK"){
        localStorage.setItem("subject", subject);
        window.location.href = "exam.html";
    }
    else if(subject.trim() === "Entertainment"){
        localStorage.setItem("subject", subject);
        window.location.href = "exam.html";
    }
    else{
        alert("Please select the subject");
    }
    

});

export default subject;



