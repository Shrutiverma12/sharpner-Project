const postForm = document.getElementById('postForm');
const postsContainer = document.getElementById('postsContainer');

const API_URL = 'http://localhost:3000/api/posts';

// GET ALL POSTS
async function fetchPosts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Unable to fetch posts');
    }

    const data = await response.json();

    postsContainer.innerHTML = '';

    data.posts.forEach((post) => {
      displayPost(post);
    });
  } catch (error) {
    console.log(error);
    postsContainer.textContent = 'Unable to load posts';
  }
}

// DISPLAY A POST
function displayPost(post) {
  const postDiv = document.createElement('div');

  const image = document.createElement('img');
  image.src = post.imageUrl;
  image.alt = 'Shared photo';
  image.width = 300;

  const description = document.createElement('h3');
  description.textContent = post.description;

  const commentHeading = document.createElement('h4');
  commentHeading.textContent = 'Comments';

  const commentsDiv = document.createElement('div');

  post.Comments.forEach((comment) => {
    const commentPara = document.createElement('p');
    commentPara.textContent = comment.text;
    commentsDiv.appendChild(commentPara);
  });

  const commentForm = document.createElement('form');

  const commentInput = document.createElement('input');
  commentInput.type = 'text';
  commentInput.placeholder = 'Write a comment...';
  commentInput.required = true;

  const commentButton = document.createElement('button');
  commentButton.type = 'submit';
  commentButton.textContent = 'Add Comment';

  commentForm.append(commentInput, commentButton);

  // ADD COMMENT
  commentForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:3000/api/comments/${post.id}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: commentInput.value,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add comment');
      }

      commentInput.value = '';
      fetchPosts();
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  });

  postDiv.append(image, description, commentHeading, commentsDiv, commentForm);

  postDiv.appendChild(document.createElement('hr'));

  postsContainer.appendChild(postDiv);
}

// CREATE POST
postForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const imageUrl = document.getElementById('imageUrl').value;
    const description = document.getElementById('description').value;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageUrl,
        description,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to create post');
    }

    postForm.reset();

    fetchPosts();
  } catch (error) {
    console.log(error);
    alert(error.message);
  }
});

// LOAD POSTS WHEN PAGE OPENS OR REFRESHES
document.addEventListener('DOMContentLoaded', fetchPosts);
