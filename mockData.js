const MOCK_DATA = {
  // Kids categories and genres
  genres: ["Magical", "Comedy", "Adventure", "Learning", "Superheroes", "Music", "Animals"],
  
  items: [
    {
      id: "bluey-playtime",
      title: "Bluey: Magic Xylophone",
      type: "show",
      hub: "disney",
      category: "Popular Cartoons",
      description: "Follow Bluey, a six-year-old Blue Heeler dog, who loves to play and turns everyday family life into extraordinary adventures! Today, Bluey and Bingo find a magic xylophone that can freeze Dad in his tracks.",
      rating: "9.6",
      duration: "1 Season (12 Ep)",
      year: "2026",
      genres: ["Comedy", "Family", "Adventure"],
      backdrop: "Images/bluey.png",
      poster: "Images/bluey.png",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      cast: [
        { name: "Bluey Heeler", character: "Self", photo: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Bingo Heeler", character: "Little Sister", photo: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Bandit Heeler", character: "Dad", photo: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      episodes: [
        { ep: 1, title: "Magic Xylophone", duration: "7m", description: "Bluey and Bingo freeze Bandit in funny poses using a magic xylophone." },
        { ep: 2, title: "Keepy Uppy", duration: "7m", description: "The family tries to keep a red balloon from touching the floor at all costs." }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 15,
          actors: [
            { name: "Bluey Heeler", character: "Self", photo: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=100&h=100&q=80" },
            { name: "Bingo Heeler", character: "Little Sister", photo: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=100&h=100&q=80" }
          ],
          sceneMusic: { title: "Bluey Theme (Instrumental)", artist: "Joff Bush" },
          trivia: "🎵 SING-ALONG LYRICS: Mum! 🐶 Dad! 🐶 Bingo! 🐶 Bluey! (Dance and clap along!)"
        },
        {
          timestampStart: 15,
          timestampEnd: 40,
          actors: [
            { name: "Bandit Heeler", character: "Dad", photo: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=100&h=100&q=80" }
          ],
          sceneMusic: { title: "Xylophone Waltz", artist: "Aura Playhouses" },
          trivia: "🐶 DID YOU KNOW? Bluey is a Blue Heeler dog. In real life, Blue Heelers are herding dogs that love running, playing, and learning new tricks!"
        }
      ]
    },
    {
      id: "kungfu-panda-4",
      title: "Kung Fu Panda 4",
      type: "movie",
      hub: "pixar",
      category: "Magical Movies",
      description: "Po is tapped to become the Spiritual Leader of the Valley of Peace, but first he must find and train a new Dragon Warrior, while a wicked sorceress plans to re-summon all master villains.",
      rating: "9.4",
      duration: "1h 34m",
      year: "2024",
      genres: ["Adventure", "Comedy", "Animals"],
      backdrop: "Images/kunfu_panda4.jpeg",
      poster: "Images/Kunfu_panda.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      cast: [
        { name: "Po", character: "Dragon Warrior", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Zhen", character: "Corsac Fox", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "The Chameleon", character: "Chameleon", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 20,
          actors: [{ name: "Po", character: "Dragon Warrior", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" }],
          sceneMusic: { title: "Kung Fu Fighting", artist: "Carl Douglas" },
          trivia: "🐼 DID YOU KNOW? The giant panda's primary diet consists of 99% bamboo! Po, however, prefers noodles and dumplings."
        }
      ]
    },
    {
      id: "doraemon-starwars",
      title: "Doraemon: Nobita's Little Star Wars",
      type: "movie",
      hub: "anime",
      category: "Popular Cartoons",
      description: "Doraemon, Nobita, and their friends team up with a tiny alien president named Papi to defend his home planet, Pirika, from a tyrannical military takeover!",
      rating: "9.3",
      duration: "1h 48m",
      year: "2022",
      genres: ["Adventure", "Comedy", "Magical"],
      backdrop: "Images/doremon_pikko_movie.jpg",
      poster: "Images/doremon.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      cast: [
        { name: "Doraemon", character: "Robotic Cat", photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Nobita Nobi", character: "Self", photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Papi", character: "President of Pirika", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 30,
          actors: [
            { name: "Doraemon", character: "Robotic Cat", photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&h=100&q=80" }
          ],
          sceneMusic: { title: "Universe", artist: "Official Hige Dandism" },
          trivia: "🚀 SPACE FACT: Papi's spaceship uses a special gravity inverter! In actual space, astronauts float because there is very little gravity."
        }
      ]
    },
    {
      id: "frozen-singalong",
      title: "Frozen: Magic & Music",
      type: "movie",
      hub: "disney",
      category: "Magical Movies",
      description: "Join Anna, Elsa, Olaf, and Kristoff in their magical kingdom of Arendelle. Sing along with full lyrics for 'Let It Go' and discover the science behind Elsa's ice palace!",
      rating: "9.5",
      duration: "1h 42m",
      year: "2025",
      genres: ["Magical", "Music", "Adventure"],
      backdrop: "Images/frozen.png",
      poster: "Images/frozen.png",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      cast: [
        { name: "Elsa", character: "Ice Queen", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Anna", character: "Princess Anna", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Olaf", character: "Happy Snowman", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 20,
          actors: [
            { name: "Elsa", character: "Ice Queen", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" }
          ],
          sceneMusic: { title: "Let It Go", artist: "Idina Menzel" },
          trivia: "🎵 SING ALONG: 'Let it go, let it go! Can't hold it back anymore! Let it go, let it go! Turn away and slam the door!'"
        },
        {
          timestampStart: 20,
          timestampEnd: 55,
          actors: [
            { name: "Olaf", character: "Happy Snowman", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80" }
          ],
          sceneMusic: { title: "In Summer", artist: "Josh Gad" },
          trivia: "❄️ SCIENCE FACT: Every single snowflake is unique and has six sides! Elsa's ice palace was inspired by geometric snowflake shapes."
        }
      ]
    },
    {
      id: "pokemon-first-movie",
      title: "Pokémon: Mewtwo Strikes Back",
      type: "movie",
      hub: "anime",
      category: "Magical Movies",
      description: "A group of trainers, including Ash Ketchum, are invited to a mysterious island to challenge Mewtwo, a genetically engineered clone of Mew who intends to conquer the world with cloned Pokémon.",
      rating: "9.1",
      duration: "1h 15m",
      year: "1998",
      genres: ["Adventure", "Superheroes", "Family"],
      backdrop: "Images/pokemon_the_first_movie.jpg",
      poster: "Images/pokemon_the_first_movie.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      cast: [
        { name: "Ash Ketchum", character: "Trainer", photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Pikachu", character: "Self", photo: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Mewtwo", character: "Legendary Pokémon", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 20,
          actors: [{ name: "Pikachu", character: "Self", photo: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=100&h=100&q=80" }],
          sceneMusic: { title: "Pokémon Theme Song", artist: "Jason Paige" },
          trivia: "🎵 SING ALONG: 'I wanna be the very best, like no one ever was! To catch them is my real test, to train them is my cause! Pokémon!'"
        }
      ]
    },
    {
      id: "zootopia-movie",
      title: "Zootopia: Bunny Cop",
      type: "movie",
      hub: "disney",
      category: "Magical Movies",
      description: "In a city of anthropomorphic animals, a rookie rabbit officer Judy Hopps and a cynical con artist fox Nick Wilde must team up to solve a mysterious conspiracy regarding missing predators.",
      rating: "9.5",
      duration: "1h 48m",
      year: "2016",
      genres: ["Comedy", "Animals", "Adventure"],
      backdrop: "Images/zootopia.jpg",
      poster: "Images/zootopia.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      cast: [
        { name: "Judy Hopps", character: "Rabbit Cop", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Nick Wilde", character: "Fox Con Artist", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 25,
          actors: [{ name: "Judy Hopps", character: "Rabbit Cop", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" }],
          sceneMusic: { title: "Try Everything", artist: "Shakira" },
          trivia: "🎵 SING ALONG: 'I won't give up, no, I won't give in, 'til I reach the end, and then I'll start again! No, I won't leave, I wanna try everything!'"
        }
      ]
    },
    {
      id: "smurfs-show",
      title: "The Smurfs: Mushroom Valley",
      type: "show",
      hub: "disney",
      category: "Popular Cartoons",
      description: "Follow the adventures of the Smurfs, tiny blue creatures living in mushroom houses in a magical forest, while dodging the evil wizard Gargamel and his cat Azrael!",
      rating: "8.9",
      duration: "2 Seasons",
      year: "2024",
      genres: ["Comedy", "Magical", "Adventure"],
      backdrop: "Images/surfs.jpg",
      poster: "Images/surfs.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      cast: [
        { name: "Papa Smurf", character: "Leader", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Smurfette", character: "Self", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      episodes: [
        { ep: 1, title: "The Magic Formula", duration: "11m", description: "Papa Smurf prepares a shield potion to keep Gargamel away from the village." },
        { ep: 2, title: "Gargamel's Trap", duration: "11m", description: "Brainy Smurf leads the team out of Gargamel's castle using a decoy map." }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 20,
          actors: [],
          sceneMusic: { title: "Smurfs Theme", artist: "Classic Audio" },
          trivia: "🍄 DID YOU KNOW? The Smurfs are 3 apples tall! They live in mushroom houses, which grow naturally in their hidden forest valley."
        }
      ]
    },
    {
      id: "peppa-muddy-puddles",
      title: "Peppa Pig: Muddy Puddles",
      type: "show",
      hub: "learn",
      category: "Learn & Play",
      description: "Peppa is a lovable, cheeky little piggy who lives with her little brother George, Mummy Pig, and Daddy Pig. She loves playing games and jumping in muddy puddles! Join them as they learn about rainfall and mud.",
      rating: "9.0",
      duration: "2 Seasons (24 Ep)",
      year: "2025",
      genres: ["Learning", "Animals", "Comedy"],
      backdrop: "Images/peppa.png",
      poster: "Images/peppa.png",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
      cast: [
        { name: "Peppa Pig", character: "Self", photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "George Pig", character: "Brother", photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      episodes: [
        { ep: 1, title: "Muddy Puddles", duration: "5m", description: "Peppa and George search for the biggest muddy puddles to jump in." },
        { ep: 2, title: "Mr. Dinosaur is Lost", duration: "5m", description: "George loses his favorite dinosaur toy, and the family acts as detectives." }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 15,
          actors: [{ name: "Peppa Pig", character: "Self", photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=100&h=100&q=80" }],
          sceneMusic: { title: "Peppa Theme", artist: "Julian Nott" },
          trivia: "🎵 SING ALONG: 'I'm Peppa Pig! *snort* This is my little brother George... and this is Mummy Pig... and this is Daddy Pig!'"
        },
        {
          timestampStart: 15,
          timestampEnd: 45,
          actors: [],
          sceneMusic: { title: "Puddle Splash", artist: "Sound Effects Team" },
          trivia: "🐷 ANIMAL FUN FACT: Why do pigs roll in the mud? Pigs don't sweat! They roll in cool mud to keep their skin cool and protect it from the hot sun!"
        }
      ]
    },
    {
      id: "nemo-underwater",
      title: "Finding Nemo: Coral Reefs",
      type: "movie",
      hub: "pixar",
      category: "Magical Movies",
      description: "After his son is captured in the Great Barrier Reef, a timid clownfish named Marlin embarks on a journey across the vast ocean to bring him home, meeting Dory, a forgetful blue tang fish.",
      rating: "9.3",
      duration: "1h 40m",
      year: "2003",
      genres: ["Adventure", "Animals", "Magical"],
      backdrop: "Images/nemo.png",
      poster: "Images/nemo.png",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      cast: [
        { name: "Marlin", character: "Clownfish Dad", photo: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=100&h=100&q=80" },
        { name: "Dory", character: "Blue Tang Fish", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" }
      ],
      xray: [
        {
          timestampStart: 0,
          timestampEnd: 30,
          actors: [{ name: "Dory", character: "Blue Tang Fish", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" }],
          sceneMusic: { title: "Ocean Symphony", artist: "Thomas Newman" },
          trivia: "🐠 OCEAN TRIVIA: Clownfish like Marlin and Nemo live inside stinging anemones! The anemone keeps the clownfish safe from bigger fish, and the clownfish helps keep the anemone clean."
        }
      ]
    },
    {
      id: "kids-champions-league",
      title: "Cartoon obstacle Games 2026",
      type: "sports",
      hub: "learn",
      category: "Live Sports",
      description: "Watch your favorite cartoon characters compete in the Annual Balloon-Popping Obstacle Race! Mickey, Bluey, and Doraemon race to the finish line to win the Golden Cup.",
      rating: "LIVE",
      duration: "45m Live",
      year: "2026",
      genres: ["Adventure", "Comedy", "Music"],
      backdrop: "Images/kunfu_panda4.jpeg",
      poster: "Images/Kunfu_panda.jpg",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      liveScore: {
        sport: "Cartoon Race",
        teamA: "Bluey Stars",
        teamAScore: 3,
        teamB: "Doraemon Team",
        teamBScore: 4,
        time: "Final Round - Lap 3"
      },
      cast: [
        { name: "Olaf", character: "Host / Commentator", photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80" }
      ]
    }
  ],

  // Banners for Kids Carousel
  banners: [
    {
      id: "bluey-playtime",
      title: "Bluey: Magic Xylophone",
      description: "Freeze Bandit! Play along with Bluey, Bingo, and Dad in their magic xylophone games. Now streaming on Disney Kids.",
      backdrop: "Images/bluey.png",
      badge: "POPULAR CARTOON",
      logo: "🌟 DISNEY KIDS"
    },
    {
      id: "kungfu-panda-4",
      title: "Kung Fu Panda 4",
      description: "Watch Po train a new Dragon Warrior to defend the Valley of Peace against the Chameleon! Direct from DreamWorks.",
      backdrop: "Images/kunfu_panda4.jpeg",
      badge: "STREAMING NOW",
      logo: "🐼 PIXAR SELECTION"
    },
    {
      id: "doraemon-starwars",
      title: "Doraemon: Little Star Wars",
      description: "Doraemon and Nobita help tiny President Papi fight back! Sync space facts and sing-along music.",
      backdrop: "Images/doremon_pikko_movie.jpg",
      badge: "ANIME BLOCKBUSTER",
      logo: "🚀 ANIME SELECTION"
    }
  ]
};

// Export structure
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MOCK_DATA;
} else {
  window.MOCK_DATA = MOCK_DATA;
}
