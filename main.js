// Get posts from localStorage

let posts = JSON.parse(localStorage.getItem("studentPosts")) || [];


// Open Create Post Box

function openPostBox() {

    const box = document.getElementById("postBox");

    box.style.display = "block";

    box.scrollIntoView({
        behavior: "smooth"
    });

}


// Create Post

function createPost() {

    const type =
        document.getElementById("postType").value;

    const title =
        document.getElementById("postTitle").value;

    const content =
        document.getElementById("postContent").value;

    const author =
        document.getElementById("postAuthor").value;


    // Check empty fields

    if (
        title === "" ||
        content === "" ||
        author === ""
    ) {

        alert("Please fill all fields.");

        return;
    }


    // Create post object

    const newPost = {

        id: Date.now(),

        type: type,

        title: title,

        content: content,

        author: author,

        likes: 0

    };


    // Add post

    posts.unshift(newPost);


    // Save to browser

    localStorage.setItem(
        "studentPosts",
        JSON.stringify(posts)
    );


    // Clear form

    document.getElementById("postTitle").value = "";

    document.getElementById("postContent").value = "";

    document.getElementById("postAuthor").value = "";


    // Hide form

    document.getElementById("postBox").style.display = "none";


    // Display posts

    displayPosts();

    alert("Post published successfully!");

}


// Display Posts

function displayPosts(list = posts) {

    const container =
        document.getElementById("postsContainer");


    container.innerHTML = "";


    if (list.length === 0) {

        container.innerHTML = `
            <p style="text-align:center;">
                No posts found.
            </p>
        `;

        return;
    }


    list.forEach(post => {

        const div = document.createElement("div");

        div.className = "post";


        const typeText =
            post.type === "note"
                ? "📚 Notes"
                : "❓ Question";


        div.innerHTML = `

            <span class="post-type">
                ${typeText}
            </span>

            <h3>
                ${post.title}
            </h3>

            <p>
                ${post.content}
            </p>

            <div class="author">
                Posted by <strong>${post.author}</strong>
            </div>

            <div class="actions">

                <button
                    class="like-btn"
                    onclick="likePost(${post.id})"
                >
                    ❤️ ${post.likes}
                </button>

                <button
                    class="delete-btn"
                    onclick="deletePost(${post.id})"
                >
                    🗑 Delete
                </button>

            </div>

        `;


        container.appendChild(div);

    });

}


// Like Post

function likePost(id) {

    const post =
        posts.find(p => p.id === id);


    if (post) {

        post.likes++;

        localStorage.setItem(
            "studentPosts",
            JSON.stringify(posts)
        );

        displayPosts();

    }

}


// Delete Post

function deletePost(id) {

    const confirmDelete =
        confirm("Delete this post?");


    if (!confirmDelete) {

        return;

    }


    posts =
        posts.filter(post => post.id !== id);


    localStorage.setItem(
        "studentPosts",
        JSON.stringify(posts)
    );


    displayPosts();

}


// Search Posts

function searchPosts() {

    const search =
        document
        .getElementById("search")
        .value
        .toLowerCase();


    const filteredPosts =
        posts.filter(post =>

            post.title
            .toLowerCase()
            .includes(search)

            ||

            post.content
            .toLowerCase()
            .includes(search)

            ||

            post.author
            .toLowerCase()
            .includes(search)

        );


    displayPosts(filteredPosts);

}


// Load posts when page opens

displayPosts();