function createCard(title,cName,views,monthsOld,duration,thumbnail){
    let viewStr
    if(views<1000000){
        let viewStr = views/1000 + "K";

    }
    else if (views>1000000){
        let viewStr = views/1000000 + "M";

    }
    else{
        let viewStr = views/1000 + "K"
    }
    let html = `<div class="card">
            <div class="image">
                <img src="${thumbnail}" alt="">
                <div class="capsule">${duration}</div>

            </div>
            <div class="text">
               <h1>${title}</h1>
               <p>${cName} . ${viewStr} views . ${monthsOld} months ago</p>
            </div>

        </div>`

        document.querySelector(".container").innerHTML =
          document.querySelector(".container").innerHTML + html;
}

createCard("Introduction to Backend | Sigma Web Dev Video #2","codeWithHarry",560000,7,"31:22","https://i.ytimg.com/vi/9JaDBYPmiJ0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLDUUhJPpVHG3CuE1RjKX3Z3q4gF2Q")