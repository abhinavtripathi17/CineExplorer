

let input = document.querySelector('input');
let btn = document.querySelector('button');
let list = document.querySelector('#list');


btn.addEventListener('click' , function(){
    let searchText = input.value;

    let data = fetchData(searchText);
    input.value = '';

})


//api call krne and show krne ke liye
function fetchData(searchText){
    axios.get(`https://api.tvmaze.com/search/shows?q=${searchText}`)
    .then(function(response){
        console.log(response.data);
        manipulateDOM(response.data);

    })
}

//DOM manipulation ke liye

function manipulateDOM(datas){
    while(list.firstChild){
        list.firstChild.remove();
    }
    for(let data of datas){
        let figure = document.createElement('figure');

        if(data.show.image){
            figure.innerHTML = `
                <img src = ${data.show.image.original} />
                <h1>${data.show.name}</h1>
                <p>${data.show.summary}</p>
            `

            list.appendChild(figure);
        }
    }
}










