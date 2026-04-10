
const calculaterList = [

    {
        id: "%",
        value: "%"

    },
    {
        id: "CE",
        value: "CE"

    }
    ,
    {
        id: "C",
        value: "C"

    },
    {
        id: "Delete",
        value: "Delete"

    },
    {
        id: "1/x",
        value: "1/x"

    },
    {
        id: "x**2",
        value: "x**2"

    }
    ,
    {
        id: "/",
        value: "/"

    }
    ,
    {
        id: "7",
        value: "7"

    },
    {
        id: "8",
        value: "8"

    }
    ,
    {
        id: "9",
        value: "9"

    }
    ,
    {
        id: "*",
        value: "*"

    },
    {
        id: "4",
        value: "4"

    }
    ,
    {
        id: "5",
        value: "5"

    }
    ,
    {
        id: "6",
        value: "6"

    }
    ,
    {
        id: "-",
        value: "-"

    }
    ,
    {
        id: "1",
        value: "1"

    }
    ,
    {
        id: "2",
        value: "2"

    }
    ,
    {
        id: "3",
        value: "3"

    }
    ,
    {
        id: "+",
        value: "+"

    }
    ,
    {
        id: "0",
        value: "0"

    }
    ,
    {
        id: ".",
        value: "."

    }
    ,
    {
        id: "=",
        value: "="

    }
]

/*for(let i=0;i<calculaterList.length;i++){
     for(let j = 0 ;j<calculaterList.length;j++){ 
           if(i != j && calculaterList[i].id === calculaterList[j]){
             console.log("there is duplicate item in the list")
           }
     }
}*/
const unorder = document.getElementById("jsList")
let inputAndAnswer = document.getElementById("answerOutput") //accessing the output container element 
const OutputFunction = (eachItem) => {       
    if(["%","1/x","x**2","*","/","+","-","."].includes(eachItem.value)){    //checking the inputElement item with previous item in the array 
            const value = inputAndAnswer.textContent.trim().split("")  
            if(["%","1/x","x**2","*","/","+","-","."].includes(value[value.length - 1])){  
                  if(["%","1/x","x**2","*","/","+","-","."].includes(eachItem.value)){
                      return;
                  }
            }
    }
    if (eachItem.value === "CE" || eachItem.value === "C") {
        inputAndAnswer.textContent = '';
    }
    else if (eachItem.value === "Delete") {
             const value = inputAndAnswer.textContent.trim().split("")  
             const new_list =[]
             for(let i=0;i<value.length -1;i++){
                  new_list.push(value[i])
             }  
             inputAndAnswer.textContent = new_list.join("")
             console.log("need to delete last thing from the number for one click", value)    
    }    
    else if (eachItem.value === "=") {
        const value = inputAndAnswer.textContent.trim()
        console.log(value)
        if (/^[0-9+\-*/().\s]+$/.test(value)) {  // filtering all waste and getting numbers from it 
            const result = Function(`"use strict"; return (${value})`)();
            console.log(result);     
            inputAndAnswer.textContent = result;
        }
    }
    else if( eachItem.value === "x**2"){
             inputAndAnswer.innerHTML += `**2`
    }
    else if(eachItem.value === "1/x"){
             inputAndAnswer.innerHTML = `1/${  inputAndAnswer.innerHTML}`
    }
    else {
        inputAndAnswer.innerHTML += `${eachItem.value}`
    }

}
const listItems = calculaterList.map(eachItem => {
    const eachListItem = document.createElement("li");
    eachListItem.textContent = eachItem.value
    eachListItem.id = eachItem.id
    eachListItem.onclick = () => OutputFunction(eachItem)
    unorder.appendChild(eachListItem)  //appending the list item to the parent one
})