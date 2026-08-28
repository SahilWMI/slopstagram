import {posts} from './data.js'

const container = document.getElementById("container")
const likeBTn = document.getElementById("like-btn")

let html = ''

// add and remove like on a post by double clicking
container.addEventListener("dblclick",function(e) {
    console.log(e.target.id)
    if(!e.target.classList.contains("liked") && e.target.id === "like-btn") {
        e.target.classList.add("liked")
    } else {
        e.target.classList.remove("liked")
    }
})
// renders theposts by iterating through each object in the array using foreach
renderPost()

function renderPost() {
    posts.forEach(e => {
        let {
        name,
        username,
        location,
        avatar,
        post,
        comment,
        likes
        } = e

        html +=`
        </div>
            <div class="user-content">
                <div class="user-info">
                    <img class="avatar" src="${avatar}" alt="">
                    <div>
                        <p class="name">${name}</p>
                        <p class="location">${location}</p>
                    </div>
                </div>
                <img class="post-img" src="${post}">
                <div class="post-detail">
                    <div class="icon-wrap">
                        <i id="like-btn" class="fa-regular fa-heart"></i>
                        <i class="fa-regular fa-comment"></i>
                        <i class="fa-regular fa-paper-plane"></i>
                    </div>
                    <br>
                    <p class="likes"><b>${likes} likes</b></p>
                    <p class="username"><b>${username}</b> ${comment}</p>
                </div>
            </div>
            `
    })
    container.innerHTML = html
}
