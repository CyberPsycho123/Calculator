let bar=document.getElementById("bar")
let buts=document.querySelectorAll("#but")
let texts=""
let pgh=["+","/","x","%"]
let j=[]
let flag=true
let store=[]
let result = [];


buts.forEach((but) => {
    but.addEventListener("click",()=>{
        if (but.value=="C" || but.value=="AC"){
            texts=""
            bar.value=texts
        }
        else{

            if (but.value=="DEL" && texts.length>0){
                for (let i=0;i<texts.length;i++){
                    j.push(texts[i])
                }
                j.pop()
                px=j.join("")
                texts=px
                bar.value=texts
                j=[]
            }
            else if (flag===false){
                if (but.value=="x" || but.value=="/" || but.value=="+" || but.value=="-"){
                    texts+=but.value
                    bar.value=texts
                    flag=true
                } 
                else{
                    if (but.value=="=" || but.value=="DEL"){

                    }
                    else{
                        texts=""
                        texts+=but.value
                        bar.value=texts
                        flag=true
                    }

                }
            }
            else if (but.value === "=") {
                let kappa = texts.replace("x", "*");
                let total = kappa.replace("÷", "/");
            
                bar.value = eval(total);
                texts = bar.value;
            
                store = texts.split("");
        
                if (texts.includes(".")) {
                    
                } 
                else {
                    for (let hj = store.length; hj > 0; hj--) {
                        if (hj % 3 === 0 && hj !== 0) {
                            store.splice(-hj, 0, ",");
                        }
                    }
                    if (store[0]===","){
                        store.splice(0,1)
                    }
            
                    
                }

                tital = store.join("");

                bar.value = tital;
                texts = tital;
                store = [];
                flag = false;
            }
            
            
            else{
                if (but.value=="=" || but.value=="DEL"){

                }
                else{
                    texts+=but.value
                    bar.value=texts

                }
            }
            if(texts[0]===pgh[0] || texts[0]===pgh[1] || texts[0]===pgh[2] || texts[0]===pgh[3]){
                texts=""
                bar.value=texts
            }
        }

    })
});
