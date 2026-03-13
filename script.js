function openMenu(){document.getElementById("sideMenu").style.right="0";}
function closeMenu(){document.getElementById("sideMenu").style.right="-260px";}

// Latest News
const newsAPIKey = "aebceef8cad0e26f7459e59d31ad86a4";
fetch(`https://gnews.io/api/v4/top-headlines?lang=en&country=in&max=6&apikey=${newsAPIKey}`)
.then(res=>res.json())
.then(data=>{
    const container=document.getElementById("news-container");
    data.articles.forEach(article=>{
        const item=document.createElement("div");
        item.classList.add("news-item");
        item.innerHTML=`<img src="${article.image||'https://via.placeholder.com/250x140'}" alt=""><h3>${article.title}</h3><p>${article.description||''}</p>`;
        container.appendChild(item);
    });
});

// World News
const worldAPIKey = "0e3e5a6514544292958efe590003e60a";
fetch(`https://api.worldnewsapi.com/search-news?language=en&api-key=${worldAPIKey}&pageSize=6`)
.then(res=>res.json())
.then(data=>{
    const container=document.getElementById("world-news");
    data.news.slice(0,6).forEach(article=>{
        const item=document.createElement("div");
        item.classList.add("news-item");
        item.innerHTML=`<img src="${article.image||'https://via.placeholder.com/250x140'}" alt=""><h3>${article.title}</h3><p>${article.description||''}</p>`;
        container.appendChild(item);
    });
});

// WORLD NEWS HOME PAGE
const worldApiKey = "0e3e5a6514544292958efe590003e60a"; // Tumhara World News API key

fetch(`https://api.worldnewsapi.com/search-news?language=en&api-key=${worldApiKey}`)
.then(res => res.json())
.then(data => {
    const container = document.getElementById("world-news");

    // 3–4 news preview on home page
    data.news.slice(0,4).forEach(article => {
        const newsItem = document.createElement("div");
        newsItem.classList.add("news-item");
        newsItem.innerHTML = `
            <img src="${article.image || 'https://via.placeholder.com/250x140'}" alt="news image">
            <h3><a href="${article.url}" target="_blank">${article.title}</a></h3>
            <p>${article.description || ''}</p>
        `;
        container.appendChild(newsItem);
    });
})
.catch(err => console.error(err));