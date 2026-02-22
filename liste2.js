let tacheselectionee = "null";
let modesupp = false;
const ajout = document.querySelector("#btn-ajouter");
const supp = document.querySelector("#btn-supprimer");
const texte = document.querySelector("#saisie");
const liste = document.querySelector("#liste");
ajout.addEventListener('click',function(){
texte.style.display = "block";
ajout.style.display = "none";
supp.style.display = "none";
});
texte.addEventListener('keydown',function(event){
if (event.key === "Enter"){
    console.log("ok");
    let text = texte.value;
    let newline = document.createElement("li");
    newline.innerText = text;
    liste.appendChild(newline);
     newline.innerText = texte.value;
        let check = document.createElement("input");
        check.type = "checkbox";
        newline.appendChild(check);
        check.addEventListener('click',function(event){ 
            event.stopPropagation();
        });
        check.addEventListener('change',function(){ 
            if(check.checked){
                newline.classList.add("out");
            } else {
                newline.classList.remove("out");
            }
        })
    newline.addEventListener('click',function(){
            modesupp = true;
            tacheselectionee = newline;
            newline.style.color = "red";
            newline.style.fontWeight = "bold";
            });
    texte.style.display = "none";
    ajout.style.display = "block";
    supp.style.display = "block";
    texte.value = ""; 
}
});
supp.addEventListener('click',function(){ 
 if(modesupp === true && tacheselectionee !== null){
    tacheselectionee.remove();
    modesupp = false;
    tacheselectionee = null;
 }
});


