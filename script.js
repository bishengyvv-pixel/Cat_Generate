var savedlist = JSON.parse(localStorage.getItem("catimagelist") || "[]");

window.onload = function () {
    savedlist.forEach(obj => {
        Rendersingleimage(obj);
    });
    Updatestate();
    Getcat();
}

async function Getcat() {
    const btn = document.getElementById("newcat");
    const img1 = document.getElementById("catimage1");

    btn.innerText = "Loading...";
    btn.disabled = true;

    try {
        console.time("完成");
        const resp1 = fetch('https://api.thecatapi.com/v1/images/search?t=' + Math.random());
        const arr = await Promise.all([resp1]);
        console.timeEnd("完成");
        const data1 = await arr[0].json();
        img1.src = data1[0].url;
    } catch (error) {
        console.error('Error fetching cat image:', error);
    } finally {
        btn.innerText = "下一只";
        btn.disabled = false;
    }
}
function Favorite(id) {
    const imgElement = document.getElementById(id);
    if (!imgElement.src) {
        alert("請先取得貓咪圖片");
        return;
    }
    if (localStorage.getItem("catimagelist")) {
        const exists = savedlist.some(item => item.url === imgElement.src);
        if (exists) {
            alert("此圖片已收藏過");
            return;
        }
    }

    const url = imgElement.src;
    const date = new Date().toLocaleDateString();
    const faveriteobject = {
        url,
        date
    };

    Addfavorite(faveriteobject);
}
function Rendersingleimage(faveriteobject) {
    const
        favorite = document.getElementById("favorite"),
        containerd = document.createElement("div"),
        newimg = document.createElement("img"),
        btn = document.createElement("button"),
        date = document.createElement("time");

    containerd.className = "favoriteitem";

    newimg.src = faveriteobject.url;

    btn.onclick = function () {
        if (confirm("确定要移除这张图片吗？")) {
            containerd.remove();
            Removefavorite(faveriteobject.url);
            return;
        }
        console.log("已取消移除");
    }
    btn.innerText = "移除";

    date.innerText = faveriteobject.date;

    favorite.appendChild(containerd);
    containerd.appendChild(newimg);
    containerd.appendChild(date);
    containerd.appendChild(btn);
}
function Removefavorite(url) {
    savedlist = savedlist.filter(item => item.url !== url);
    localStorage.setItem("catimagelist", JSON.stringify(savedlist));
    console.log("移除成功");
    console.log(savedlist);
    Updatestate();
}
function Removeallfavorite() {
    if (!confirm("确定要清空所有收藏吗？")) {
        console.log("已取消清空");
        return;
    }
    // const favoriteitems = document.getElementsByClassName("favoriteitem");
    // while (favoriteitems.length > 0) {
    //   favoriteitems[0].remove();
    // }
    document.getElementById("favorite").innerHTML = "";
    savedlist = [];
    localStorage.setItem("catimagelist", JSON.stringify(savedlist));
    console.log("已清空收藏");
    console.log(savedlist);
    Updatestate();
}
function Addfavorite(obj) {
    savedlist.push(obj);
    localStorage.setItem("catimagelist", JSON.stringify(savedlist));
    Rendersingleimage(obj);
    console.log("收藏成功");
    console.log(savedlist);
    Updatestate();
}
function Updatestate() {
    if (savedlist.length === 0) {
        if (!document.getElementById("noitem")) {
            const content = document.createElement("span");
            content.id = "noitem";
            content.innerText = "目前没有收藏猫！";
            document.getElementById("favorite").appendChild(content);
        }
        const removeallbtn = document.getElementById("removeallbtn");
        if (removeallbtn) {
            removeallbtn.remove();
        }
        return;
    }
    if (!document.getElementById("removeallbtn")) {
        const removeallbtn = document.createElement("button");
        removeallbtn.id = "removeallbtn";
        removeallbtn.innerText = "清空收藏";
        removeallbtn.onclick = Removeallfavorite;
        document.getElementById("titel").appendChild(removeallbtn);
    }
    const noitem = document.getElementById("noitem");
    if (noitem) {
        noitem.remove();
    }
}