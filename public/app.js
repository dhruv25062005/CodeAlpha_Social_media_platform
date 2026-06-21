window.onload = () => {
    loadPosts();
};

// Create Post
async function createPost() {
    const content =
        document.getElementById("content").value.trim();

    const username =
        localStorage.getItem("username") || "Guest";

    const mediaInput =
        document.getElementById("mediaFile");

    const file =
        mediaInput ? mediaInput.files[0] : null;

    if (!content && !file) {
        alert("Write something or select a file!");
        return;
    }

    try {
        const formData = new FormData();

        formData.append(
            "username",
            username
        );

        formData.append(
            "content",
            content
        );

        if (file) {
            formData.append(
                "media",
                file
            );
        }

        const response = await fetch("/api/posts", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        document.getElementById("content").value = "";

        if (mediaInput) {
            mediaInput.value = "";
        }

        loadPosts();

    } catch (error) {
        console.error(error);
        alert("Failed to create post");
    }
}

// Load Posts
async function loadPosts() {
    try {
        const res = await fetch("/api/posts");

        if (!res.ok) {
            throw new Error("Failed to load posts");
        }

        const posts = await res.json();

        const postsDiv =
            document.getElementById("posts");

        postsDiv.innerHTML = "";

        posts.forEach(post => {

            const firstLetter =
                post.username
                    ? post.username.charAt(0).toUpperCase()
                    : "U";

            const likes =
                post.likes
                    ? post.likes.length
                    : 0;

            const dislikes =
                post.dislikes
                    ? post.dislikes.length
                    : 0;

            const comments =
                post.comments || [];

            const date =
                post.createdAt
                    ? new Date(post.createdAt).toLocaleString()
                    : "Just now";

            let mediaHtml = "";

            if (
                post.media &&
                post.mediaType &&
                post.mediaType.startsWith("image/")
            ) {
                mediaHtml = `
                    <img
                        src="${post.media}"
                        class="post-media"
                        alt="Post Image">
                `;
            }
            else if (
                post.media &&
                post.mediaType &&
                post.mediaType.startsWith("video/")
            ) {
                mediaHtml = `
                    <video
                        controls
                        class="post-media">
                        <source
                            src="${post.media}"
                            type="${post.mediaType}">
                        Your browser does not support video.
                    </video>
                `;
            }
            else if (post.media) {
                mediaHtml = `
                    <a
                        href="${post.media}"
                        target="_blank"
                        class="document-link">
                        📄 Open Document
                    </a>
                `;
            }

            postsDiv.innerHTML += `
                <div class="post">

                    <div class="post-header">

                        <div class="avatar">
                            ${firstLetter}
                        </div>

                        <div>
                            <div class="username">
                                ${post.username}
                            </div>

                            <small style="color:gray;">
                                ${date}
                            </small>
                        </div>

                    </div>

                    <div class="post-content">
                        ${post.content || ""}
                    </div>

                    ${mediaHtml}

                    <div class="likes">
                        ❤️ ${likes} Likes |
                        👎 ${dislikes} Dislikes
                    </div>

                    <div class="post-actions">

                        <button
                            class="like-btn"
                            onclick="likePost('${post._id}')">
                            ❤️ Like
                        </button>

                        <button
                            class="comment-btn"
                            onclick="dislikePost('${post._id}')">
                            👎 Dislike
                        </button>

                    </div>

                    <input
                        class="comment-input"
                        id="comment-${post._id}"
                        placeholder="Add a comment...">

                    <div style="padding:15px;">
                        <button
                            class="comment-btn"
                            onclick="addComment('${post._id}')">
                            Comment
                        </button>
                    </div>

                    <ul class="comment-list">
                        ${comments.map(comment => `
                            <li>💬 ${comment}</li>
                        `).join("")}
                    </ul>

                </div>
            `;
        });

    } catch (error) {
        console.error(error);
        alert("Failed to load posts");
    }
}

// Like Post
async function likePost(id) {
    try {
        const username =
            localStorage.getItem("username") || "Guest";

        const response = await fetch(
            `/api/posts/like/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to like post");
        }

        loadPosts();

    } catch (error) {
        console.error(error);
    }
}

// Dislike Post
async function dislikePost(id) {
    try {
        const username =
            localStorage.getItem("username") || "Guest";

        const response = await fetch(
            `/api/posts/dislike/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to dislike post");
        }

        loadPosts();

    } catch (error) {
        console.error(error);
    }
}

// Add Comment
async function addComment(id) {
    try {
        const input =
            document.getElementById(`comment-${id}`);

        const comment =
            input.value.trim();

        if (!comment) {
            alert("Write a comment first!");
            return;
        }

        const response = await fetch(
            `/api/posts/comment/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    comment
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add comment");
        }

        input.value = "";

        loadPosts();

    } catch (error) {
        console.error(error);
        alert("Failed to add comment");
    }
}