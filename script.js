const movies = [
  { title: "The Exorcist", year: 1973, subgenre: "Supernatural", director: "William Friedkin", synopsis: "Upaya eksorsisme untuk menyelamatkan seorang gadis yang mengalami kerasukan ekstrem." },
  { title: "The Texas Chain Saw Massacre", year: 1974, subgenre: "Slasher", director: "Tobe Hooper", synopsis: "Sekelompok anak muda terjebak di rumah terpencil milik keluarga kanibal." },
  { title: "Halloween", year: 1978, subgenre: "Slasher", director: "John Carpenter", synopsis: "Pembunuh bertopeng kembali ke kota asalnya pada malam Halloween." },
  { title: "Alien", year: 1979, subgenre: "Sci-Fi Horror", director: "Ridley Scott", synopsis: "Kru kapal kargo luar angkasa menghadapi makhluk parasit mematikan." },
  { title: "The Shining", year: 1980, subgenre: "Psychological Horror", director: "Stanley Kubrick", synopsis: "Penulis yang menjaga hotel terpencil saat musim dingin perlahan kehilangan kewarasan." },
  { title: "The Thing", year: 1982, subgenre: "Sci-Fi Horror", director: "John Carpenter", synopsis: "Peneliti di Antartika berhadapan dengan entitas yang bisa meniru makhluk hidup." },
  { title: "A Nightmare on Elm Street", year: 1984, subgenre: "Slasher", director: "Wes Craven", synopsis: "Remaja diburu di dalam mimpi mereka oleh sosok bercakar besi." },
  { title: "Ringu", year: 1998, subgenre: "Supernatural", director: "Hideo Nakata", synopsis: "Kaset video terkutuk membawa kematian tujuh hari setelah ditonton." },
  { title: "The Blair Witch Project", year: 1999, subgenre: "Found Footage", director: "Daniel Myrick & Eduardo Sánchez", synopsis: "Tiga pembuat film dokumenter tersesat di hutan penuh legenda penyihir." },
  { title: "Ju-On: The Grudge", year: 2002, subgenre: "Supernatural", director: "Takashi Shimizu", synopsis: "Kutukan dendam yang melekat pada sebuah rumah menular ke siapa pun yang masuk." },
  { title: "28 Days Later", year: 2002, subgenre: "Infected / Survival", director: "Danny Boyle", synopsis: "London porak-poranda setelah virus kemarahan menyebar luas." },
  { title: "The Descent", year: 2005, subgenre: "Survival Horror", director: "Neil Marshall", synopsis: "Ekspedisi gua berubah menjadi teror saat terjebak bersama predator bawah tanah." },
  { title: "Rec", year: 2007, subgenre: "Found Footage", director: "Jaume Balagueró & Paco Plaza", synopsis: "Kru TV dan petugas pemadam kebakaran terkurung di apartemen yang dikarantina." },
  { title: "Sinister", year: 2012, subgenre: "Supernatural", director: "Scott Derrickson", synopsis: "Penulis kriminal menemukan rekaman pembunuhan keluarga di rumah barunya." },
  { title: "The Conjuring", year: 2013, subgenre: "Supernatural", director: "James Wan", synopsis: "Investigator paranormal membantu keluarga yang diteror entitas di rumah pertanian." },
  { title: "Get Out", year: 2017, subgenre: "Psychological Horror", director: "Jordan Peele", synopsis: "Kunjungan akhir pekan ke rumah keluarga pacar menyimpan rahasia kelam." },
  { title: "Hereditary", year: 2018, subgenre: "Psychological Horror", director: "Ari Aster", synopsis: "Tragedi keluarga membuka warisan okultisme yang mengerikan." },
  { title: "Pengabdi Setan 2: Communion", year: 2022, subgenre: "Supernatural", director: "Joko Anwar", synopsis: "Teror lama kembali menghantui keluarga di rumah susun saat badai melanda." }
];

const movieList = document.getElementById("movieList");
const decadeFilter = document.getElementById("decadeFilter");
const yearFilter = document.getElementById("yearFilter");
const searchInput = document.getElementById("searchInput");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Isi dropdown tahun unik dari terbaru ke terlama
const years = [...new Set(movies.map(m => m.year))].sort((a, b) => b - a);
years.forEach(year => {
  const option = document.createElement("option");
  option.value = year;
  option.textContent = year;
  yearFilter.appendChild(option);
});

function renderMovies() {
  const selectedDecade = decadeFilter.value;
  const selectedYear = yearFilter.value;
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = movies.filter(movie => {
    const movieDecade = Math.floor(movie.year / 10) * 10;
    const matchDecade = selectedDecade === "all" || movieDecade === Number(selectedDecade);
    const matchYear = selectedYear === "all" || movie.year === Number(selectedYear);
    const matchText =
      !keyword ||
      movie.title.toLowerCase().includes(keyword) ||
      movie.subgenre.toLowerCase().includes(keyword) ||
      movie.director.toLowerCase().includes(keyword);

    return matchDecade && matchYear && matchText;
  });

  movieList.innerHTML = "";
  resultCount.textContent = `Menampilkan ${filtered.length} dari ${movies.length} film`;

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach(movie => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="meta">
        <span>${movie.year}</span>
        <span>${movie.subgenre}</span>
      </div>
      <h2>${movie.title}</h2>
      <p class="director">Sutradara: ${movie.director}</p>
      <p>${movie.synopsis}</p>
    `;
    movieList.appendChild(card);
  });
}

decadeFilter.addEventListener("change", () => {
  // Jika dekade diubah dan tahun terpilih tidak masuk dekade itu, reset tahun ke "all"
  if (
    yearFilter.value !== "all" &&
    decadeFilter.value !== "all" &&
    Math.floor(Number(yearFilter.value) / 10) * 10 !== Number(decadeFilter.value)
  ) {
    yearFilter.value = "all";
  }
  renderMovies();
});

yearFilter.addEventListener("change", () => {
  // Sinkronkan dekade otomatis saat tahun spesifik dipilih
  if (yearFilter.value !== "all") {
    decadeFilter.value = String(Math.floor(Number(yearFilter.value) / 10) * 10);
  }
  renderMovies();
});

searchInput.addEventListener("input", renderMovies);

resetFilterBtn.addEventListener("click", () => {
  searchInput.value = "";
  decadeFilter.value = "all";
  yearFilter.value = "all";
  renderMovies();
});

renderMovies();