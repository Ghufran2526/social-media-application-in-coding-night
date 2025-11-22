var posts = JSON.parse(localStorage.getItem("posts")) || [];

// Show/hide login/signup
function showSignup() {
  document.getElementById("loginBox").classList.add("hide");
  document.getElementById("signupBox").classList.remove("hide");
}

function showLogin() {
  document.getElementById("signupBox").classList.add("hide");
  document.getElementById("loginBox").classList.remove("hide");
}

// Signup
function signup() {
  var name = document.getElementById("signupName").value;
  var email = document.getElementById("signupEmail").value;
  var password = document.getElementById("signupPassword").value;

  if(name === "" || email === "" || password === "") {
    alert("Fill all fields");
    return;
  }

  var user = {name: name, email: email, password: password};
  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful! Login now");
  showLogin();
}

// Login
function login() {
  var email = document.getElementById("loginEmail").value;
  var password = document.getElementById("loginPassword").value;
  var user = JSON.parse(localStorage.getItem("user"));

  if(!user) { alert("Signup first!"); return; }

  if(email === user.email && password === user.password) {
    localStorage.setItem("loggedIn", "true");
    showApp();
  } else { alert("Wrong details"); }
}

// Show app
function showApp() {
  document.getElementById("authSection").classList.add("hide");
  document.getElementById("socialApp").classList.remove("hide");

  var user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("welcomeUser").innerText = "Welcome, " + user.name;

  displayPosts();
}

// Logout
function logout() {
  localStorage.removeItem("loggedIn");
  location.reload();
}

// Auto login
if(localStorage.getItem("loggedIn") === "true") {
  showApp();
}

// Create post
function createPost() {
  var text = document.getElementById("postText").value;
  var image = document.getElementById("postImage").value;

  if(text === "") { alert("Write something"); return; }

  var post = {
    id: Date.now(),
    text: text,
    image: image,
    likes: 0,
    date: new Date().toLocaleString()
  };

  posts.unshift(post);
  localStorage.setItem("posts", JSON.stringify(posts));

  document.getElementById("postText").value = "";
  document.getElementById("postImage").value = "";

  displayPosts();
}

// Display posts
function displayPosts() {
  var container = document.getElementById("postContainer");
  container.innerHTML = "";

  for(var i=0; i<posts.length; i++){
    var post = posts[i];
    var html = '<div class="post">';
    html += '<p>' + post.text + '</p>';
    if(post.image) html += '<img src="'+post.image+'">';
    html += '<small>'+post.date+'</small><br>';
    html += '<button class="like" onclick="likePost('+post.id+')">❤️ '+post.likes+'</button>';
    html += '<button class="delete" onclick="deletePost('+post.id+')">🗑️</button>';
    html += '</div>';
    container.innerHTML += html;
  }
}

// Like post
function likePost(id) {
  for(var i=0;i<posts.length;i++){
    if(posts[i].id === id){ posts[i].likes++; break; }
  }
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

// Delete post
function deletePost(id) {
  posts = posts.filter(function(post){ return post.id !== id; });
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

// Search posts
function searchPosts() {
  var input = document.getElementById("searchInput").value.toLowerCase();
  var container = document.getElementById("postContainer");
  container.innerHTML = "";

  for(var i=0;i<posts.length;i++){
    var post = posts[i];
    if(post.text.toLowerCase().includes(input)){
      var html = '<div class="post">';
      html += '<p>' + post.text + '</p>';
      if(post.image) html += '<img src="'+post.image+'">';
      html += '<small>'+post.date+'</small><br>';
      html += '<button class="like" onclick="likePost('+post.id+')">❤️ '+post.likes+'</button>';
      html += '<button class="delete" onclick="deletePost('+post.id+')">🗑️</button>';
      html += '</div>';
      container.innerHTML += html;
    }
  }
}

// Sort posts
function sortPosts() {
  var value = document.getElementById("sort").value;

  if(value === "new") posts.sort(function(a,b){ return b.id - a.id; });
  if(value === "old") posts.sort(function(a,b){ return a.id - b.id; });
  if(value === "likes") posts.sort(function(a,b){ return b.likes - a.likes; });

  displayPosts();
}

// Dark/Light Mode
function toggleTheme(){
  var body = document.body;
  if(body.classList.contains("dark-mode")) body.classList.remove("dark-mode");
  else body.classList.add("dark-mode");
}
