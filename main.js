let getData = document.getElementById('api-call')

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data =>
        getData.innerHTML = data.map((item) => {
            return `<div class="col-lg-3 col-md-3 col-sm-12 mt-3">
                <div class="card"">
                    <div class="card-body">
                        <h5 class="card-title">${item.id}</h5>
                        <p class="card-text">${item.name}</p>
                        <p class="card-text">${item.username}</p>
                        <p class="card-text">${item.address.city}</p>
                        <p class="card-text">${item.phone}</p>
                        <p class="card-text">${item.website}</p>
                    </div>
                </div>
            </div>`
        }).join('')
    )