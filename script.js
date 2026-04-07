// // beb2o   5 steps heb2o 1 step



// // object has properties and methods bt3amel beha m3 el AJAX
// // asmo XML ashan kano beb3to data feh abl el JASON


// // msh bnheb nt3amel m3 el object direct f hna5od mno object (instance) oop


// // 1-
// let myHttp = new XMLHttpRequest()



// // 2- establish connection
// myHttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=tomato")

// // 3- send request
// myHttp.send()




// let allRecipes = []


// myHttp.addEventListener('load', function () {
//     // arr of objs   [{},{},{}]
//     allRecipes = JSON.parse(myHttp.response).recipes


//     displayData()

// })




// function displayData() {
//     let cartona = ``;


//     for (let i = 0; i < allRecipes.length; i++) {
//         cartona += `

//               <div class="col-4">
//                 <div class="card h-100">
//                     <img src="${allRecipes[i].image_url}" class="card-img img" alt="">
//                     <p>${allRecipes[i].title}<p>
//                 </div>
//             </div>
//         `
//     }

//     document.getElementById("rowData").innerHTML = cartona
// }
// _________________________________________________________________________


// function getpasta() {
//     // 1-
//     let myHttp = new XMLHttpRequest()
//     // 2- establish connection
//     myHttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pasta")

//     // 3- send request
//     myHttp.send()

//     // 4- res
//     myHttp.addEventListener('load', function () {
//         console.log("pasta")
//     })
// }
// function getpizza() {
//     // 1-
//     let myHttp = new XMLHttpRequest()
//     // 2- establish connection
//     myHttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza")

//     // 3- send request
//     myHttp.send()

//     // 4- res
//     myHttp.addEventListener('load', function () {
//         console.log("pizza")
//     })
// }
// function getcorn() {
//     // 1-
//     let myHttp = new XMLHttpRequest()
//     // 2- establish connection
//     myHttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=corn")

//     // 3- send request
//     myHttp.send()

//     // 4- res
//     myHttp.addEventListener('load', function () {
//         console.log("corn")
//     })
// }


// function allDone() {
//     console.log("Done")
// }

// async function allRecipes() {
//     await getpasta()
//     await getcorn()
//     await getpizza()
// }


// async function getPizza() {
//     let res = await fetch("https://forkify-api.herokuapp.com/api/search?q=pizza")

//     let data = await res.json()
//     console.log(data)
// }
// getPizza()



// __________________________________________________________


// getallrecipes("pizza")

// let btn = document.querySelector(".btn")
// let input = document.querySelector("input")


// btn.addEventListener("click", function () {
//     // console.log(input.value)
//     //msh ayza tsht8l awl mftah la ayza lma ad8t ala zorar 
//     getallrecipes(input.value)
// })



// // ashan a5leha global
// let allrecipes = []
// async function getallrecipes(meal) {

//     let loading = document.querySelector(".loading")
//     try {

//         loading.classList.remove("d-none")

//         let res = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`)

//         let data = await res.json()

//         // array of objs [{},{},{}]
//         allrecipes = data.recipes
//         console.log(allrecipes)
//         displayData()

//     } catch (error) {

//         alert("invalid data")

//     }
//     finally {
//         loading.classList.add("d-none")
//     }
// }


// // displayData() lw 3mlt kda htsh8l ala tol mn 8er data

// function displayData() {
//     let cartona = ""


//     for (let i = 0; i < allrecipes.length; i++) {
//         cartona += `

//           <div class="col-md-4">
//                 <div class="card h-100">
//                     <img src="${allrecipes[i].image_url}" class="card-img img"  alt="not found">
//                     <p>${allrecipes[i].title}</p>
//                 </div>
//             </div>
//         `
//     }
//     document.getElementById("rowData").innerHTML = cartona
// }

// ___________________________________________

async function test() {
    let obj = {
        name: "Ashraf",
        age: 24,
        job: "Backend Developer"
    }
    let res = await fetch("https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            body: JSON.stringify(obj),
            headers: {
                "Content-Type": "application/json"
            }
        }
    )
    let data = await res.json()
    console.log(data)
}
test()