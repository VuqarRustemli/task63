fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => {
        const tbody = document.querySelector("#postsTable tbody");

        data.forEach(post => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td>${post.userId}</td>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
          `;
            tbody.appendChild(row);
        });
    })
    .catch(error => {
        console.error(error);
    });