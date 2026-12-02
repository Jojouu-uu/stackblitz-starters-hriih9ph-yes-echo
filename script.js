
// ECHO - Main App Script

// Get saved posts
let posts = JSON.parse(localStorage.getItem("echo_posts")) || [];

// Save posts
function savePosts() {
  localStorage.setItem("echo_posts", JSON.stringify(posts));
  }

  // Display posts
  function displayPosts() {
    const container = document.getElementById("posts");
      container.innerHTML = "";

        posts.forEach((post, index) => {
            const article = document.createElement("article");
                article.className = "post";

                    const author = document.createElement("p");
                        author.className = "muted";
                            author.textContent = post.author + " · " + post.time;

                                const content = document.createElement("h3");
                                    content.textContent = post.content;

                                        const likeButton = document.createElement("button");
                                            likeButton.textContent =
                                                  (post.liked ? "♥ " : "♡ ") + post.likes;

                                                      likeButton.onclick = () => likePost(index);

                                                          article.append(author, content, likeButton);
                                                              container.appendChild(article);
                                                                });
                                                                }

                                                                // Create a post
                                                                function createPost() {
                                                                  const input = document.getElementById("postInput");
                                                                    const content = input.value.trim();

                                                                      if (!content) {
                                                                          alert("Write something first!");
                                                                              return;
                                                                                }

                                                                                  posts.unshift({
                                                                                      author: "@you",
                                                                                          content: content,
                                                                                              likes: 0,
                                                                                                  liked: false,
                                                                                                      time: "Just now"
                                                                                                        });

                                                                                                          savePosts();
                                                                                                            displayPosts();

                                                                                                              input.value = "";
                                                                                                                alert("Your Echo has been posted!");
                                                                                                                }

                                                                                                                // Like a post
                                                                                                                function likePost(index) {
                                                                                                                  const post = posts[index];

                                                                                                                    if (!post) return;

                                                                                                                      post.liked = !post.liked;
                                                                                                                        post.likes += post.liked ? 1 : -1;

                                                                                                                          savePosts();
                                                                                                                            displayPosts();
                                                                                                                            }

                                                                                                                            // Daily Echo
                                                                                                                            function answerDaily() {
                                                                                                                              const answer = prompt(
                                                                                                                                  "What do you think about today's Daily Echo?"
                                                                                                                                    );

                                                                                                                                      if (!answer || !answer.trim()) return;

                                                                                                                                        posts.unshift({
                                                                                                                                            author: "@you · Daily Echo",
                                                                                                                                                content: answer.trim(),
                                                                                                                                                    likes: 0,
                                                                                                                                                        liked: false,
                                                                                                                                                            time: "Just now"
                                                                                                                                                              });

                                                                                                                                                                savePosts();
                                                                                                                                                                  displayPosts();

                                                                                                                                                                    alert("Your Daily Echo response is live!");
                                                                                                                                                                    }

                                                                                                                                                                    // Load saved posts
                                                                                                                                                                    displayPosts();

                                                                                                                                                                    console.log("ECHO is running!");
                                                                                                                                                                    
