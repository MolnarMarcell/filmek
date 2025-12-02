const movies = [
  {"id":1,"title":"Csillagok háborúja","year":1977,"genre":"Sci-Fi"},
  {"id":2,"title":"A remény rabjai","year":1994,"genre":"Dráma"},
  {"id":3,"title":"A keresztapa","year":1972,"genre":"Krimi"},
  {"id":4,"title":"Mátrix","year":1999,"genre":"Sci-Fi"},
  {"id":5,"title":"Titanic","year":1997,"genre":"Romantikus"},
  {"id":6,"title":"Forrest Gump","year":1994,"genre":"Dráma"},
  {"id":7,"title":"Harry Potter és a bölcsek köve","year":2001,"genre":"Fantasy"},
  {"id":8,"title":"A Gyűrűk Ura: A Gyűrű Szövetsége","year":2001,"genre":"Fantasy"},
  {"id":9,"title":"Pókember","year":2002,"genre":"Akció"},
  {"id":10,"title":"Az oroszlánkirály","year":1994,"genre":"Animáció"},
  {"id":11,"title":"A sötét lovag","year":2008,"genre":"Akció"},
  {"id":12,"title":"Inception","year":2010,"genre":"Sci-Fi"},
  {"id":13,"title":"Joker","year":2019,"genre":"Dráma"},
  {"id":14,"title":"Gladiátor","year":2000,"genre":"Akció"},
  {"id":15,"title":"Toy Story","year":1995,"genre":"Animáció"}
];
const filmekKontener = document.querySelector('.filmek-kontener');
const kedvencekKontener = document.querySelector('.kedvencek-kontener');

movies.forEach(movie => {
    const filmdiv = document.createElement('div');
    filmdiv.style.border = "1px solid black";
    filmdiv.style.margin = "10px";
    filmdiv.style.padding = "10px";
    const kedvencekGomb = document.createElement('span');
    kedvencekGomb.style.cursor = "pointer";
    kedvencekGomb.innerHTML = '&#10025;'; // Star character
    filmdiv.innerHTML = `<h4>${movie.title} (${movie.year}) - ${movie.genre}</h4>`;
    kedvencekGomb.addEventListener('click', () => {
        kedvencekKontener.appendChild(filmdiv);
        kedvencekGomb.remove();
    });
    filmdiv.appendChild(kedvencekGomb);
    filmekKontener.appendChild(filmdiv);
});