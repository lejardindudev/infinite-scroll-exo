// console.log(container);
const url = "https://randomuser.me/api/?page=1&results=10&nat=fr&seed=abc";
// Initialisation pagination
let currentPage = 0;
let isLoading = false; 


// Initalisation dimensions
// - hauteur de document
let documentHeight;
//  - hauteur de fenêtre
let viewportHeight = window.innerHeight;
console.log("viewport : ",viewportHeight);
//  - hauteur de confort avant nouvelle requete
const comfortHeight = 100;


// Préparation du DOM
const container = document.querySelector(".container");
// Acces global à la variable
let loader;

// Fonctions
const getUsers = async () => {
    try {
        currentPage++;
        res = await fetch(`https://randomuser.me/api/?page=${currentPage}&results=10&nat=fr&seed=abc`);
        data = await res.json();
        if(res.ok){
            const users = [...data.results];
            // Libère l'envoi de requêtes lors de la detection du scroll
            isLoading = false;
            return users;
        }else{
            window.removeEventListener("scroll",handleScroll);
        }
    } catch (err) {
        throw err;
    }finally{
        // faire disparaitre le loader en CSS
        loader.classList.add("fadeOut");
    }
}

const showUsers = (userArray,domTarget) => {
    userArray.forEach(user => {
        const userCard = document.createElement('div');
        userCard.classList.add('user-card',user.gender);
        userCard.innerHTML = `
             
            <h3>${user.name.first} ${user.name.last}</h3>
            <ul>
                <li>Age : ${user.dob.age}</li>
                <li>Ville : ${user.location.city}</li>
            </ul>
            <p class="phone">${user.phone}</p>
            <a href="mailto:${user.email}">${user.email}</a>
        `;
        domTarget.append(userCard);
    })
    
}
const getAndShowUsers = async () => {
    // Vérifie si une requete a été lancé pendant le scroll
    if(isLoading) return;
        // Définit le chargement sur true => bloque les requetes supplémentaires
    isLoading = true;
    loader = document.createElement('div');
    loader.classList.add("loaderArea");
    // supprimer le loader du DOM après avoir fini son animation CSS
    loader.addEventListener("animationend",()=>{
        loader.remove();
    })
    container.appendChild(loader);
    loader.textContent = "Loading ...";
    loader.style.display = "block";
    const users = await getUsers(currentPage);
    showUsers (users,container);
}

const handleScroll = async () => {
    documentHeight = Math.max( document.body.scrollHeight, document.documentElement.scrollHeight );
    const remainingSpace = documentHeight - viewportHeight - comfortHeight
    const scrollY = window.scrollY;
    console.log("scroll : ",scrollY);
    console.log("Espace restant :  ",remainingSpace)
        if(scrollY >= documentHeight - viewportHeight - comfortHeight){
            await getAndShowUsers();
        }
}

getAndShowUsers();
window.addEventListener("scroll",handleScroll);

// showUsers(users,container)
