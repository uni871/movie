// 疑似データ
const videos = [
  {
    id: "dQw4w9WgXcQ",
    title: "神動画",
    channel: "テストチャンネル"
  },
  {
    id: "9bZkp7q19f0",
    title: "バズ動画",
    channel: "公式チャンネル"
  }
];

// URLパラメータ取得
function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

/* 動画切替 */
function loadVideo() {
  const id = getParam("v");
  const video = videos.find(v => v.id === id);
  if (!video) return;

  document.getElementById("player").src =
    `https://www.youtube.com/embed/${video.id}`;
  document.getElementById("title").textContent = video.title;
  document.getElementById("channel").textContent = video.channel;
}

/* 検索 */
function searchVideos() {
  const q = document.getElementById("search").value;
  const list = document.getElementById("list");
  list.innerHTML = "";

  videos
    .filter(v => v.title.includes(q))
    .forEach(v => {
      list.innerHTML += `
        <a href="watch.html?v=${v.id}" class="video">
          <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg">
          <h3>${v.title}</h3>
          <p>${v.channel}</p>
        </a>`;
    });
}

/* アカウント */
function login() {
  const name = prompt("ユーザー名");
  if (name) localStorage.setItem("user", name);
  showUser();
}

function showUser() {
  const u = localStorage.getItem("user");
  document.getElementById("user").textContent =
    u ? `👤 ${u}` : "ログイン";
}

/* コメント */
function postComment() {
  const text = document.getElementById("comment").value;
  const user = localStorage.getItem("user");
  if (!user) return alert("ログインして");

  const key = "comments_" + getParam("v");
  const comments = JSON.parse(localStorage.getItem(key) || "[]");
  comments.push({ user, text });

  localStorage.setItem(key, JSON.stringify(comments));
  document.getElementById("comment").value = "";
  loadComments();
}

function loadComments() {
  const key = "comments_" + getParam("v");
  const comments = JSON.parse(localStorage.getItem(key) || "[]");
  const box = document.getElementById("comments");
  box.innerHTML = "";

  comments.forEach(c => {
    box.innerHTML += `<p><b>${c.user}</b> ${c.text}</p>`;
  });
}

/* 登録 */
function subscribe() {
  const ch = document.getElementById("channel").textContent;
  const subs = JSON.parse(localStorage.getItem("subs") || "[]");

  if (!subs.includes(ch)) {
    subs.push(ch);
    localStorage.setItem("subs", JSON.stringify(subs));
    alert("チャンネル登録しました");
  }
}
