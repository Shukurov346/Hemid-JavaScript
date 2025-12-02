let addBtn = document.querySelector(".add .span-add");
let mainBox = document.querySelector(".main");
let inputEl = document.querySelector("input");
let labelEl = document.querySelector("label");
let wrapper = document.createElement("div");
let container = document.querySelector(".newElementDiv");
let plusBtn = document.querySelector(".plus");
let ulList = document.createElement("ul");
let closeBtn = document.querySelector(".X-btn");
let sortBtn = document.querySelector(".sort-bottom");

ulList.style.listStyleType = "none";
container.appendChild(wrapper);
wrapper.appendChild(ulList);


let itemCounter = 0;
let isAscending = true;

addBtn.addEventListener("click", () => {
    itemCounter++;

    wrapper.style.width = "286px";
    wrapper.style.minHeight = "43.5px";
    wrapper.style.borderRadius = "10px";
    wrapper.style.border = "1px solid #c4c4c4";
    wrapper.style.display = "none";
    wrapper.style.marginTop = "42px";
    wrapper.style.paddingTop = "10px";
    wrapper.style.paddingLeft = "30px";
    wrapper.style.marginLeft = "20px";

    labelEl.style.display = "none";
    wrapper.style.display = "block";

    let liEl = document.createElement("li");
    let imgEl = document.createElement("img");
    let spanEl = document.createElement("span");

    spanEl.classList.add("newSpan");
    spanEl.dataset.id = itemCounter;
    spanEl.textContent = spanEl.dataset.id + ". " + inputEl.value;
    inputEl.value = "";

    ulList.appendChild(liEl);
    liEl.appendChild(spanEl);
    liEl.appendChild(imgEl);

    imgEl.src = "./scc.img/Group 77.svg";
    imgEl.style.position = "absolute";
    imgEl.style.right = "10px";
    imgEl.style.bottom = "10px";
    imgEl.style.cursor = "pointer";
    imgEl.style.display = "block";

    liEl.style.position = "relative";
    liEl.style.paddingBottom = "10px";

    imgEl.addEventListener("click", () => {
        liEl.remove();
        if (ulList.children.length == 0) {
            labelEl.style.display = "block";
            closeBtn.style.display = "none";
            wrapper.style.display = "none";
        }
    });

    imgEl.addEventListener("mouseenter", () => {
        imgEl.src = "./scc.img/Group 78.svg";
    });

    imgEl.addEventListener("mouseleave", () => {
        imgEl.src = "./scc.img/Group 77.svg";
    });
});


plusBtn.addEventListener("click", () => {
    labelEl.style.display = "block";
    closeBtn.style.display = "none";
});


sortBtn.addEventListener("click", () => {
    let spanList = document.querySelectorAll("li span");
    let dataArr = [];

    spanList.forEach(sp => {
        let val = sp.textContent.split(". ")[1];
        let id = sp.dataset.id;
        dataArr.push({ id: id, value: val });
    });

    dataArr.sort((a, b) => {
        let aNum = Number(a.value);
        let bNum = Number(b.value);

        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        } else {
            return isAscending
                ? a.value.localeCompare(b.value)
                : b.value.localeCompare(a.value);
        }
    });

    for (let i = 0; i < spanList.length; i++) {
        spanList[i].textContent = dataArr[i].id + ". " + dataArr[i].value;
    }

    let sortIcon = document.querySelector(".sort-bottom");

    sortIcon.addEventListener("mouseenter", () => {
        if (isAscending) {
            sortIcon.src = "./scc.img/Group 73.svg";
        } else {
            sortIcon.src = "./scc/img/Group 89.svg";
        }
    });

    sortIcon.addEventListener("mouseleave", () => {
        if (isAscending) {
            sortIcon.src = "./scc.img/Group 74.svg";
        } else {
            sortIcon.src = "./scc.img/Group 90.svg";
        }
    });

    if (isAscending) {
        sortIcon.src = "./scc.img/Group 90.svg";
    } else {
        sortIcon.src = "./scc.img/Group 74.svg";
    }

    isAscending = !isAscending;
});