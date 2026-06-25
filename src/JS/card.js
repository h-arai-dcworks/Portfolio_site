export function renderCards(){

    const data = [
{
    name: "京華樓",
    img: "../src/assets/card1.png",
    rating: "評価：3.6",
    genre: "ジャンル : 中華",
    averagePrice : "予算：¥1000~2000"
    
},
{
    name: "ひろ輝",
    img: "../src/assets/card2.png",
    rating: "評価：3.2",
    genre: "ジャンル : うどん",
    averagePrice : "予算：¥1000~2000"

},
{
    name: "-杜記-",
    img: "../src/assets/card3.png",
    rating: "評価：3.4",
    genre: "ジャンル : 中華",
    averagePrice : "予算：¥1000~2000"
},
{
    name: "-鳳林-",
    img: "../src/assets/card4.png",
    rating: "評価：4.2",
    genre: "ジャンル : 中華/カレー",
    averagePrice : "予算：¥1000~2000"
},
{
    name: "-スパイスカレースタンド 輪心-",
    img: "../src/assets/card5.png",
    rating: "評価：3.5",
    genre: "ジャンル :  カレー",
    averagePrice : "予算：¥1000~2000"
},
{
    name: "-JH Cafe-",
    img: "../src/assets/card6.png",
    rating: "評価：3.34",
    genre: "ジャンル : 洋食 ダイニングバー",
    averagePrice : "予算：¥1000~2000"
},
{
    name: "-BLUES GUITAR FOREVER-",
    img: "../src/assets/card7.png",
    rating: "評価：3.24",
    genre: "ジャンル : 洋食 イタリアン",
    averagePrice : "予算：¥2000~3000"
},
{
    name: "-洋食堂 ジャグカフェ-",
    img: "../src/assets/card8.png",
    rating: "評価：3.31",
    genre: "ジャンル : イタリアン",
    averagePrice : "予算：¥2000~3000"
},
{
    name: "-横濱炸鶏排-",
    img: "../src/assets/card9.png",
    rating: "評価：3.39",
    genre: "ジャンル : からあげ",
    averagePrice : "予算：¥1000~"
},
{
    name: "-ウチキパン-",
    img: "../src/assets/card10.png",
    rating: "評価：3.71",
    genre: "ジャンル : パン",
    averagePrice : "予算：¥1000~"
},
{
    name: "-ペンギンベーカリー-",
    img: "../src/assets/card11.png",
    rating: "評価：3.06",
    genre: "ジャンル : パン",
    averagePrice : "予算：¥1000~"
},
{
    name: "-好記園-",
    img: "../src/assets/card12.png",
    rating: "評価：3.4",
    genre: "ジャンル : 中華",
    averagePrice : "予算：¥1000~2000"
}
];
const container = document.querySelector(".cards");

container.innerHTML = "";

data.forEach(item =>{
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `

    <div class="img-warp">
    <img src="${item.img}" alt="${item.name}">
    </div>

    <div class="card-content">
    <div class="card-title">${item.name}</div>
    <p>${item.rating}</p>
    <p>${item.genre}</p>
    <p>${item.averagePrice}</p>
    </div>
    `;

    container.appendChild(card);
});

}


