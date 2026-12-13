const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

/* =========================================================
   PAGE 4: TITLE FINDER (NO STORAGE / NO DATABASE)
   ========================================================= */
const finderForm = document.getElementById('finder-form');

if (finderForm) {
  const kirokuCatalog = [
    // Anime (7)
    { title: "One Piece", format: "anime", genre: "action fantasy", vibe: "epic", desc: "A young pirate sets sail across uncharted seas to claim the legendary treasure.", image: "images/homePage2.jpg", url: "https://anilist.co/search/anime?search=One%20Piece" },
    { title: "Solo Leveling", format: "anime", genre: "action fantasy", vibe: "fast-paced", desc: "The world's weakest hunter gains a mysterious system that lets him level up alone.", image: "images/homePage3.png", url: "https://anilist.co/search/anime?search=Solo%20Leveling" },
    { title: "Black Clover", format: "anime", genre: "action fantasy comedy", vibe: "epic", desc: "Born without magic in a magical world, Asta trains relentlessly to become Wizard King.", image: "images/explore1.png", url: "https://anilist.co/search/anime?search=Black%20Clover" },
    { title: "Bleach", format: "anime", genre: "action fantasy", vibe: "epic", desc: "Ichigo Kurosaki inherits the powers of a Soul Reaper to protect the living and the dead.", image: "images/explore2.png", url: "https://anilist.co/search/anime?search=Bleach" },
    { title: "Frieren: Beyond Journey's End", format: "anime", genre: "fantasy slice of life", vibe: "calm", desc: "An immortal elf mage travels to understand human life after her party's victory ends.", image: "images/explore3.jpg", url: "https://anilist.co/search/anime?search=Frieren" },
    { title: "Steins;Gate", format: "anime", genre: "sci-fi mystery", vibe: "mind-bending", desc: "An eccentric inventor accidentally discovers how to send messages back in time.", image: "images/explore4.jpg", url: "https://anilist.co/search/anime?search=Steins%3BGate" },
    { title: "Horimiya", format: "anime", genre: "romance comedy slice of life", vibe: "calm", desc: "Two classmates discover each other's hidden sides outside of high school.", image: "images/explore5.jpg", url: "https://anilist.co/search/anime?search=Horimiya" },

    // Manga (4)
    { title: "Vagabond", format: "manga", genre: "action", vibe: "dark", desc: "A philosophical journey following swordsman Miyamoto Musashi's pursuit of mastery.", image: "images/homePage4.png", url: "https://anilist.co/search/manga?search=Vagabond" },
    { title: "Sakamoto Days", format: "manga", genre: "action comedy slice of life", vibe: "fast-paced", desc: "A retired legendary hitman runs a quiet convenience store while dodging assassins.", image: "images/homePage5.jpg", url: "https://anilist.co/search/manga?search=Sakamoto%20Days" },
    { title: "Berserk", format: "manga", genre: "action fantasy", vibe: "dark", desc: "Guts, a lone mercenary branded for sacrifice, battles fate in a dark medieval world.", image: "images/explore6.jpg", url: "https://anilist.co/search/manga?search=Berserk" },
    { title: "Chainsaw Man", format: "manga", genre: "action fantasy mystery", vibe: "dark", desc: "A debt-ridden teen merges with his devil pet to hunt monsters for survival.", image: "images/explore7.png", url: "https://anilist.co/search/manga?search=Chainsaw%20Man" },

    // Manhwa (11)
    { title: "The Stellar Swordmaster", format: "manhwa", genre: "action fantasy", vibe: "epic", desc: "A slum boy guided by a mysterious voice rises toward knighthood and honor.", image: "images/homePage6.jpg", url: "https://anilist.co/search/manga?search=The%20Stellar%20Swordmaster" },
    { title: "Infinite Mage", format: "manhwa", genre: "fantasy action", vibe: "epic", desc: "An abandoned orphan obsessed with learning uncovers the boundless logic of magic.", image: "images/explore8.jpg", url: "https://anilist.co/search/manga?search=Infinite%20Mage" },
    { title: "The Demon King Overrun by Heroes", format: "manhwa", genre: "action comedy fantasy", vibe: "lighthearted", desc: "A weary Demon King tries to retire peacefully, only to deal with relentless heroes.", image: "images/explore9.jpg", url: "https://anilist.co/search/manga?search=The%20Demon%20King%20Overrun%20by%20Heroes" },
    { title: "Omniscient Reader's Viewpoint", format: "manhwa", genre: "action fantasy mystery", vibe: "mind-bending", desc: "The sole reader of an obscure web novel must survive when its apocalypse becomes real.", image: "images/explore10.jpg", url: "https://anilist.co/search/manga?search=Omniscient%20Reader" },
    { title: "The Beginning After the End", format: "manhwa", genre: "fantasy action", vibe: "epic", desc: "A former king reincarnates into a world of magic seeking a second chance at life.", image: "images/explore11.jpg", url: "https://anilist.co/search/manga?search=The%20Beginning%20After%20the%20End" },
    { title: "Tower of God", format: "manhwa", genre: "fantasy mystery action", vibe: "mind-bending", desc: "Bam enters a treacherous tower where every floor tests his resolve to find his friend.", image: "images/explore12.jpg", url: "https://anilist.co/search/manga?search=Tower%20of%20God" },
    { title: "Nano Machine", format: "manhwa", genre: "action sci-fi fantasy", vibe: "fast-paced", desc: "A martial arts outcast receives futuristic nanomachines from a descendant.", image: "images/explore13.jpg", url: "https://anilist.co/search/manga?search=Nano%20Machine" },
    { title: "Return of the Mount Hua Sect", format: "manhwa", genre: "action comedy fantasy", vibe: "lighthearted", desc: "A legendary swordsman wakes up a century later to rebuild his fallen sect.", image: "images/explore14.jpg", url: "https://anilist.co/search/manga?search=Return%20of%20the%20Mount%20Hua%20Sect" },
    { title: "Legend of the Northern Blade", format: "manhwa", genre: "action", vibe: "dark", desc: "The last heir of a disgraced sect trains in secret to uncover a martial conspiracy.", image: "images/explore15.jpg", url: "https://anilist.co/search/manga?search=Legend%20of%20the%20Northern%20Blade" },
    { title: "Eleceed", format: "manhwa", genre: "action comedy slice of life", vibe: "lighthearted", desc: "A kind-hearted teen with super-speed teams up with a powerful secret agent trapped in a cat.", image: "images/explore16.jpg", url: "https://anilist.co/search/manga?search=Eleceed" },
    { title: "Pick Me Up", format: "manhwa", genre: "action fantasy mystery", vibe: "dark", desc: "A top mobile game strategist is pulled inside the unforgiving game as a 1-star hero.", image: "images/explore17.jpg", url: "https://anilist.co/search/manga?search=Pick%20Me%20Up" },

    // Manhua (4)
    { title: "Magic Emperor", format: "manhua", genre: "action fantasy", vibe: "dark", desc: "A betrayed demonic emperor reincarnates as a lowly steward plotting his comeback.", image: "images/homePage7.jpg", url: "https://anilist.co/search/manga?search=Magic%20Emperor" },
    { title: "The Eternal Supreme", format: "manhua", genre: "action comedy fantasy", vibe: "lighthearted", desc: "A fallen martial legend returns in a teenager's body to reclaim his peak power.", image: "images/explore18.jpg", url: "https://anilist.co/search/manga?search=The%20Eternal%20Supreme" },
    { title: "Rebirth of the Ultimate Master", format: "manhua", genre: "action fantasy", vibe: "fast-paced", desc: "After a fatal betrayal, a grandmaster awakens in his youth with all past knowledge.", image: "images/explore19.jpg", url: "https://anilist.co/search/manga?search=Rebirth%20of%20the%20Ultimate%20Master" },
    { title: "Tales of Demons and Gods", format: "manhua", genre: "fantasy romance action", vibe: "epic", desc: "Returning to his teenage years, Nie Li uses future wisdom to save his city and loved ones.", image: "images/explore20.jpg", url: "https://anilist.co/search/manga?search=Tales%20of%20Demons%20and%20Gods" }
  ];

  const finderResults = document.getElementById('finder-results');
  const finderStatus = document.getElementById('finder-status');
  const genreSelect = document.getElementById('finder-genre');
  const vibeSelect = document.getElementById('finder-vibe');
  const surpriseBtn = document.getElementById('surprise-btn');

  // Build a result card dynamically in the DOM
  function renderFinderCards(items, statusMessage, tagText) {
    finderResults.innerHTML = '';
    finderStatus.textContent = statusMessage;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      const card = document.createElement('article');
      card.className = 'catalog-card';

      const imgWrap = document.createElement('div');
      imgWrap.className = 'poster-img-wrap';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title + ' cover poster';
      imgWrap.appendChild(img);

      const body = document.createElement('div');
      body.className = 'poster-body';

      const tag = document.createElement('span');
      tag.className = 'match-tag';
      tag.textContent = tagText;

      const badge = document.createElement('span');
      badge.className = 'badge badge-' + item.format;
      badge.textContent = item.format;

      const title = document.createElement('h3');
      title.textContent = item.title;

      const genre = document.createElement('p');
      genre.className = 'card-genres';
      genre.textContent = item.genre.toUpperCase();

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = item.desc;

      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'card-link';
      link.textContent = 'View on AniList →';

      body.appendChild(tag);
      body.appendChild(badge);
      body.appendChild(title);
      body.appendChild(genre);
      body.appendChild(desc);
      body.appendChild(link);

      card.appendChild(imgWrap);
      card.appendChild(body);
      finderResults.appendChild(card);
    }
  }

  finderForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const selectedMedium = document.querySelector('input[name="medium"]:checked').value;
    const selectedGenre = genreSelect.value;
    const selectedVibe = vibeSelect.value;

    // Pass 1: Check exact match (Medium + Genre + Tone)
    const exactMatches = [];
    for (let i = 0; i < kirokuCatalog.length; i++) {
      const item = kirokuCatalog[i];
      const mediumOk = selectedMedium === 'all' || item.format === selectedMedium;
      const genreOk = selectedGenre === 'all' || item.genre.includes(selectedGenre);
      const vibeOk = selectedVibe === 'all' || item.vibe === selectedVibe;

      if (mediumOk && genreOk && vibeOk) {
        exactMatches.push(item);
      }
    }

    if (exactMatches.length > 0) {
      const topThree = exactMatches.slice(0, 3);
      renderFinderCards(
        topThree,
        'Found ' + exactMatches.length + ' match(es). Showing top ' + topThree.length + ':',
        'Top Match'
      );
    } else {
      // Pass 2: Close match inside the chosen medium
      const closeMatches = [];
      for (let i = 0; i < kirokuCatalog.length; i++) {
        const item = kirokuCatalog[i];
        const mediumOk = selectedMedium === 'all' || item.format === selectedMedium;
        const genreOrVibeOk = item.genre.includes(selectedGenre) || item.vibe === selectedVibe;

        if (mediumOk && genreOrVibeOk) {
          closeMatches.push(item);
        }
      }

      if (closeMatches.length > 0) {
        const topClose = closeMatches.slice(0, 3);
        renderFinderCards(
          topClose,
          'No exact 3-way match—showing closest picks in your chosen medium:',
          'Close Match'
        );
      } else {
        // Pass 3: Fallback across all mediums
        const fallback = kirokuCatalog.filter(function (item) {
          return item.genre.includes(selectedGenre);
        }).slice(0, 3);

        renderFinderCards(
          fallback.length > 0 ? fallback : kirokuCatalog.slice(0, 3),
          'No exact match in that medium—here are similar picks across Kiroku:',
          'Suggested Pick'
        );
      }
    }
  });

  surpriseBtn.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * kirokuCatalog.length);
    renderFinderCards([kirokuCatalog[randomIndex]], 'Randomly picked a surprise title for you:', 'Surprise Pick');
  });
}