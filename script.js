// 模拟假数据
const data = [
    {
        platform: "B站",
        title: "蒲熠星《名侦探学院》最新幕后花絮",
        time: "2025-08-09 14:30",
        link: "https://www.bilibili.com"
    },
    {
        platform: "微博",
        title: "蒲熠星晒出工作日常",
        time: "2025-08-09 12:15",
        link: "https://weibo.com"
    },
    {
        platform: "小红书",
        title: "蒲熠星同款穿搭分享",
        time: "2025-08-08 20:45",
        link: "https://xiaohongshu.com"
    }
];

function renderFeed() {
    const feed = document.getElementById("feed");
    feed.innerHTML = data.map(item => `
        <div class="card">
            <h3>${item.title}</h3>
            <small>${item.platform} ｜ ${item.time}</small>
            <p><a href="${item.link}" target="_blank">查看详情</a></p>
        </div>
    `).join("");
}

renderFeed();
