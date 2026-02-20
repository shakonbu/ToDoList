 // This represents each todo

window.onload = function() {
    // alert("The window has fully loaded.");
    let todoList = document.querySelectorAll("li");
    setToggleButton(todoList);

    personalText=document.getElementById("userText1");
    btnPers=document.getElementById("addTask1");
    personalText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnPers.click();
  }
  });

   workText=document.getElementById("userText2");
    btnwork=document.getElementById("addTask2");
    workText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnwork.click();
  }
  });

   billsText=document.getElementById("userText3");
    btnBills=document.getElementById("addTask3");
    billsText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnBills.click();
  }
  });

   bucklstText=document.getElementById("userText4");
    btnBucklst=document.getElementById("addTask4");
    bucklstText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnBucklst.click();
  }
});
   bdaysText=document.getElementById("userText5");
    btnBdays=document.getElementById("addTask5");
    bdaysText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnBdays.click();
  }
});
   tipsplanText=document.getElementById("userText6");
    btnTrips=document.getElementById("addTask6");
    tipsplanText.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Enter" (keyCode 13 or event.key === "Enter")
  if (event.key === "Enter") {
    //event.preventDefault();   
    btnTrips.click();
  }
});


};

// The following is where the whole functionality of the app will be
function setToggleButton(todoList){
    // alert("toggle fired");
todoList.forEach(e => {
    // debugger;
   // alert(e.parentElement.id);
  let listText = e.querySelector(".task");
  let btnDone = document.createElement("button");
  e.appendChild(btnDone);
  btnDone.innerHTML = "<i class='fa fa-check'></i>";
  btnDone.addEventListener("click", () => {
    done(listText,btnDone);
  });
});

}
// The function that should create a line-through on the task that is clicked on
function done(listText,btnDone) {
    //debugger;
    listText.classList.toggle("checked");
    btnDone.classList.toggle("btnDone");
 
    if(listText.classList.contains("checked")){
    checkalltaskscompleted(listText,listText.parentElement.parentElement.id);
    }
  }
function AddTask(userText,tasks){
    if(document.getElementById(userText).value.trim()!==''){
    // alert("text area => " + userText);
   let TList=document.getElementById(tasks);
   let liitem=document.createElement("li");
   liitem.classList.add('alignList');
   TList.appendChild(liitem);
   let taskDiv=document.createElement("div");
  
   //debugger;
   taskDiv.classList.add("task");
   taskDiv.innerHTML=document.getElementById(userText).value;
    liitem.appendChild(taskDiv);

   let btnDone = document.createElement("button");
   btnDone.classList.add('btnDone');
  taskDiv.appendChild(btnDone);
  btnDone.innerHTML = "<i class='fa fa-check-circle-o fa-2xs chkTog'></i>";
  btnDone.addEventListener("click", () => {
    done(taskDiv,btnDone);
  });
  document.getElementById(userText).value="";
}
}



function startRecording(userText,tasks){    
    if(!('webkitSpeechRecognition' in window))
    {
        alert('Your browser is not supporting . Either change the browser or the current browser settings ')
        return;
    }

    let uText=document.getElementById(userText)
      
    recognize=new webkitSpeechRecognition();
    recognize.language='en-US';
    recognize.continuous=false;
    recognize.interimResults=false;

    recognize.start();
    recognize.onresult=function(event)
    {
        const transcript=event.results[0][0].transcript;
        //return transcript;
        document.getElementById(userText).value=transcript;

       // repeatit(transcript);
        //debugger;
        voices = window.speechSynthesis.getVoices();
        const utterance= new SpeechSynthesisUtterance("confirm with Yes to add above");
        utterance.voice=voices[3];
        speechSynthesis.speak(utterance);
       
        permitRecogonize=new webkitSpeechRecognition();
    permitRecogonize.language='en-US';
    permitRecogonize.continuous=false;
    permitRecogonize.interimResults=false;

    
    permitRecogonize.start();
    permitRecogonize.onresult=function(permitEvent)
    {
        const getPermitText=permitEvent.results[0][0].transcript;
        //alert(getPermitText);
        if(getPermitText.search("yes")>=0)
        {
            //alert("calling addtask method");
            AddTask(userText,tasks);
        }
    };
    };

    recognize.onerror=function(e){
        console.error("Error occured in recognizing your voice "+e.error);
    };
}

function repeatit(translate){
voices = window.speechSynthesis.getVoices();
        const utterance= new SpeechSynthesisUtterance(translate);
        utterance.voice=voices[3];
        speechSynthesis.speak(utterance);
}
async function checkalltaskscompleted(listText,uList){
   // debugger; 
   let isChecked=true;
    const listItems = document.querySelectorAll('#'+uList +' li');
    listItems.forEach(item => {
   // console.log(item.textContent);
    if(!item.childNodes[0].classList.contains('checked'))
    {
        
        isChecked=false;
        //break;
       // return false;
        //alert(item);
    // You can also manipulate the item, e.g.,
    // item.style.color = 'blue';
    }
});
if(isChecked)
{
    switch(uList){
        case 'tasks1':
            document.getElementById('persCongrats').style.display='block';
            await delay(2000);
            document.getElementById('persCongrats').style.display='none';
            break;
            case 'tasks2':
            document.getElementById('workCongrats').style.display='block';
            await delay(2000);
            document.getElementById('workCongrats').style.display='none';
            break;
            case 'tasks3':
            document.getElementById('billsCongrats').style.display='block';
            await delay(2000);
            document.getElementById('billsCongrats').style.display='none';
            break;
            case 'tasks4':
            document.getElementById('buckCongrats').style.display='block';
            await delay(2000);
            document.getElementById('buckCongrats').style.display='none';
            break;
            case 'tasks5':
            document.getElementById('bdaysCongrats').style.display='block';
            await delay(2000);
            document.getElementById('bdaysCongrats').style.display='none';
            break;
            case 'tasks6':
            document.getElementById('tripsCongrats').style.display='block';
            await delay(2000);
            document.getElementById('tripsCongrats').style.display='none';
            break;
            default:
                alert('congrats!');
                break;
    }
    check4AllTasksCompleted();

}
  }


  function delay(ms)
{
    return new Promise(resolve=> setTimeout(resolve,ms));
}

async function check4AllTasksCompleted(){
    let todoList = document.querySelectorAll("li");
    debugger;
    let isChecked=true;
    todoList.forEach(item => {
   // console.log(item.textContent);
    if(!item.childNodes[0].classList.contains('checked'))
    {        
        isChecked=false;       
    }
    });
    if(isChecked){
        allCongrats
        document.getElementById('allCongrats').style.display='block';
            await delay(3000);
            document.getElementById('allCongrats').style.display='none';
    }
}