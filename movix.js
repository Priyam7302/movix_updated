const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

let data_trMv = document.querySelector("#data_trMv");
let data_pop = document.querySelector("#data_pop");
let data_topRate = document.querySelector("#data_topRate");

const api_key = "369ee80d4eeddde4c58de276d137958c";
const base_url = "https://api.themoviedb.org/3";
const IMG_BASE_PATH = "https://image.tmdb.org/t/p/w500/";

const initial_urls = {
  btn_trMvDay: `${base_url}/trending/movie/day?language=en-US&api_key=${api_key}`,
  btn_popMv: `${base_url}/movie/popular?language=en-US&page=1&api_key=${api_key}`,
  btn_topRateMv: `${base_url}/movie/top_rated?language=en-US&page=1&api_key=${api_key}`,
};

const other_urls = {
  btn_trMvWeek: `${base_url}/trending/movie/week?language=en-US&api_key=${api_key}`,
  btn_popTvSh: `${base_url}/tv/popular?language=en-US&page=1&api_key=${api_key}`,
  btn_topRateSh: `${base_url}/tv/top_rated?language=en-US&page=1&api_key=${api_key}`,
};

const obj1 = {
  btn_trMvDay: null,
  btn_popMv: null,
  btn_topRateMv: null,
};

const obj2 = {
  btn_trMvWeek: null,
  btn_popTvSh: null,
  btn_topRateSh: null,
};

window.addEventListener("load", show);

async function show() {
  let promises = [];

  for (let key in initial_urls) {
    let url = initial_urls[key];
    let promise = fetch(url).then((res) => res.json());
    promises.push(promise);
  }

  let final = await Promise.all(promises);

  let keys = Object.keys(initial_urls);
  keys.forEach((key, index) => {
    obj1[key] = final[index].results;
  });

  console.log(obj1);
  //show everything
  print1(obj1);
}

// let btns = document.querySelectorAll(".btns");
// for (let j = 0; j < btns.length; j++) btns[j].addEventListener("click", print);
let btnContainers = document.querySelectorAll(".toggle-btns");

btnContainers.forEach((container) => {
  const buttons = container.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", print);

    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});

async function print(e) {
  if (Object.keys(obj1).includes(e.target.id)) {
    //show everything
    console.log(e.target.id);
    let y = e.target.id;
    printEverthing(y);
  } else if (
    Object.keys(obj2).includes(e.target.id) &&
    // Object.values(obj2).find((x) => x == null)
    obj2[e.target.id] == null
  ) {
    let response = await fetch(other_urls[e.target.id]);
    console.log(response);

    let result = await response.json();
    let results = result.results;
    console.log(results);

    obj2[e.target.id] = results;
    console.log(obj2[e.target.id]);

    let y = e.target.id;
    printEverthing(y);
  } else {
    //if obj2[e.target.id]!=null
    let y = e.target.id;
    printEverthing(y);
  }
}

const containers1 = {
  btn_trMvDay: data_trMv,
  btn_popMv: data_pop,
  btn_topRateMv: data_topRate,
};
const containers2 = {
  btn_trMvWeek: data_trMv,
  btn_popTvSh: data_pop,
  btn_topRateSh: data_topRate,
};

function print1(obj) {
  for (const key in obj) {
    const container = containers1[key];
    console.log(container);

    obj[key].forEach((item) => {
      //   console.log(item);

      let img = document.createElement("img");
      img.src = IMG_BASE_PATH + item.poster_path;
      img.alt = item.title || item.name;
      //   console.log(img);

      container.append(img);
    });
  }
}

function printEverthing(y) {
  if (Object.keys(obj2).includes(y)) {
    const key = y;
    const container = containers2[key];
    container.innerHTML = "";
    console.log(container);

    obj2[key].forEach((item) => {
      console.log(item);

      let img = document.createElement("img");
      img.src = IMG_BASE_PATH + item.poster_path;
      img.alt = item.title || item.name;
      console.log(img);

      container.append(img);
    });
  } else {
    //Object.keys(obj1).includes(e.target.id)
    const key = y;
    const container = containers1[key];
    container.innerHTML = "";
    console.log(container);

    obj1[key].forEach((item) => {
      console.log(item);

      let img = document.createElement("img");
      img.src = IMG_BASE_PATH + item.poster_path;
      img.alt = item.title || item.name;
      console.log(img);

      container.append(img);
    });
  }
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
