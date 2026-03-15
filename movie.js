const movies = [
  {
    id: 1,
    title: "Black Panther",
    genre: "Action",
    year: 2018,
    Image: "images/black.webp",
    description:
      "King T'Challa returns home to the reclusive, technologically advanced African nation of Wakanda to serve as his country's new leader.",
    downloadUrl:
      "https://vdl.np-downloader.com/sdm_downloads/download-black-panther-2018/",
  },
  {
    id: 2,
    title: "The Union",
    genre: "Action",
    year: 2024,
    Image: "images/union.webp",
    description:
      "A New Jersey construction worker goes from regular guy to aspiring spy when his long-lost high school sweetheart recruits him for an espionage mission.",
    downloadUrl:
      "https://www.lulacloud.com/d/EtWrKPsWy05-the-union-2024-awafim-tv-mkv",
  },
  {
    id: 3,
    title: "Black Panther 2",
    genre: "Action",
    year: 2022,
    Image: "images/blac.webp",
    description:
      "Queen Ramonda, Shuri, M’Baku, Okoye and the Dora Milaje fight to protect their nation from intervening world powers in the wake of King T’Challa’s death. ",
    downloadUrl:
      "https://downloadwella.com/axz8iamc0gmd/Black.Panther.Wakanda.Forever.(NKIRI.COM).2022.BluRay.DOWNLOADED.FROM.NKIRI.COM.b.mkv.html",
  },
  {
    id: 4,
    title: "The Accountant",
    genre: "Action, Drama",
    year: 2016,
    Image: "images/the account.webp",
    description:
      "As a math savant uncooks the books for a new client, the Treasury Department closes in on his activities and the body count starts to rise.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies1.co.za/wp-content/uploads/2025/05/The_Accountant_(2016).mkv",
  },
  {
    id: 5,
    title: "The Accountant 2",
    genre: "Action, Drama",
    year: 2025,
    Image: "images/accountant.webp",
    description:
      "When an old acquaintance is murdered, Wolff is compelled to solve the case. Realizing more extreme measures are necessary, Wolff recruits his estranged and highly lethal brother, Brax, to help.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies1.co.za/wp-content/uploads/2025/06/The_Accountant_2_(2025).mkv",
  },
  {
    id: 6,
    title: "Follow My Voice",
    genre: "Romance, Drama",
    year: 2024,
    Image: "images/the rookie (2).webp",
    description:
      "After a health crisis that keeps her home, Klara does nothing but listen to her favorite radio show, Follow My Voice. But one day she wonders: is it possible to fall in love with someone she has only heard on the radio but never met? ",
    downloadUrl:
      "https://vdl.np-downloader.com/sdm_downloads/download-follow-my-voice-2025/",
  },
  {
    id: 7,
    title: "Gangs of Lagos",
    genre: "Action",
    year: 2023,
    Image: "images/gangs.jpg",
    description:
      "Obalola, Gift, and Ify are three friends born and raised in Ìsàlẹ̀ Èkó, a community dominated by political, criminal, and gang violence, theft, and struggle of power.",
    downloadUrl:
      "https://www.lulacloud.com/d/yAlRrvvCo08-gangs-of-lagos-2023-awafim-tv-mkv",
  },
  {
    id: 8,
    title: "Zootopia",
    genre: "Comedy",
    year: 2016,
    Image: "images/zoo.webp",
    description:
      "Determined to prove herself, Officer Judy Hopps, the first bunny on Zootopia's police force, jumps at the chance to crack her first case.",
    downloadUrl:
      "https://loadedfiles.org/ed2ee6438252b217/Zootopia.2016.540p.x265.AAC.[9jaRocks.Com].mkv",
  },
  {
    id: 9,
    title: "Zootopia 2",
    genre: "Comedy",
    year: 2025,
    Image: "images/zoo 2.webp",
    description:
      "After cracking the biggest case in Zootopia's history, rookie cops Judy Hopps and Nick Wilde find themselves on the twisting trail of a great mystery.",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-5781/",
  },

  {
    id: 10,
    title: "Paradise City",
    genre: "Action",
    year: 2022,
    Image: "images/city.webp",
    description:
      "Renegade bounty hunter Ryan Swan must carve his way through the Hawaiian crime world to wreak vengeance on the kingpin who murdered his father.",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-5481/",
  },
  {
    id: 11,
    title: "A Tribe Called Judah",
    genre: "Comedy, Drama",
    year: 2023,
    Image: "images/tribe.jpg",
    description:
      "The Judah family, led by the audacious Mama JJ, faces a crisis as Jedidah develops renal failure. Sons, from different fathers and tribes, unite to raise funds.",
    downloadUrl: "https://www.ngmovies.com.ng/a-tribe-called-judah-2023-v2/",
  },
  {
    id: 12,
    title: "The Roundup ",
    genre: "Action",
    year: 2022,
    Image: "images/round.webp",
    description:
      "The 'Beast Cop' Ma Seok-do heads to a foreign country to extradite a suspect, but soon after his arrival, he discovers additional murder cases ",
    downloadUrl:
      "https://www.lulacloud.com/d/BEmEeihIW06-the-roundup-2022-awafim-tv-mkv",
  },
  {
    id: 13,
    title: "To All the Boys: Always and Forever",
    genre: "Drama, Romance, Comedy",
    year: 2021,
    Image: "images/boys.webp",
    description:
      "Senior year of high school takes center stage as Lara Jean returns from a family trip to Korea and considers her college plans — with and without Peter.",
    downloadUrl:
      "https://www.naijaprey.tv/to-all-the-boys-always-and-forever-2021/",
  },
  {
    id: 14,
    title: "Yes Day",
    genre: "Comedy",
    year: 2021,
    Image: "images/yes.webp",
    description:
      "A mom and dad who usually say no decide to say yes to their kids' wildest requests — with a few ground rules — on a whirlwind day of fun and adventure.",
    downloadUrl: "https://films.waploaded.com/movie/435087/yes-day-2021",
  },
  {
    id: 15,
    title: "The Idea of You ",
    genre: "Romance, Drama, Comedy",
    year: 2024,
    Image: "images/idea.webp",
    description:
      "40-year-old single mom Solène begins an unexpected romance with 24-year-old Hayes Campbell, the lead singer of August Moon, the hottest boy band on the planet.",
    downloadUrl:
      "https://www.lulacloud.com/d/kWSJFtSpB07-the-idea-of-you-2024-awafim-tv-mkv",
  },
  {
    id: 16,
    title: "Home Turf",
    genre: "Romance, Comedy",
    year: 2025,
    Image: "images/home.webp",
    description:
      "Cassidy is the president of a small college whose life is thrown for a loop when freshmen on the football team move into her home. Can Logan, the handsome coach, help smooth things over?",
    downloadUrl:
      "https://loadedfiles.org/4c40966372d7f85e/Home.Turf.2025.540p.X265.AAC.[9jaRocks.Com].mkv",
  },
  {
    id: 17,
    title: "The Wrecking Crew",
    genre: " Action, Comedy",
    year: 2026,
    Image: "images/wrecking crew.webp",
    description:
      "Estranged half-brothers Jonny and James reunite after their father’s mysterious death. As they search for the truth, buried secrets reveal a conspiracy threatening to tear their family apart.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/The.Wrecking.Crew_.2026",
  },
  {
    id: 18,
    title: "Damsel ",
    genre: " Action",
    year: 2024,
    Image: "images/damsel.webp",
    description:
      "A young woman’s marriage to a charming prince turns into a fierce fight for survival when she’s offered up as a sacrifice to a fire-breathing dragon.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Damsel.2024",
  },
  {
    id: 19,
    title: "The Bluff",
    genre: "Action, Drama",
    year: 2026,
    Image: "images/bluf.jpg",
    description:
      "Ercell “Bloody Mary” Bodden, a former pirate queen who has traded the high seas for a quiet life on the island of Cayman Brac.",
    downloadUrl:
      "https://meetdownload.com/13482ef933264bce8b2a8673bfe8fc10/the-bluff-2026-24407-mkv",
  },
  {
    id: 20,
    title: "Blackout",
    genre: "Action, Crime",
    year: 2026,
    Image: "images/blackout.jpg",
    description:
      "Two former Army Special Forces operatives, Noah Daniels and his wife Ella , who are attempting to start a quiet civilian life running a business out of a clandestine warehouse.",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-5798/",
  },
  {
    id: 21,
    title: "Shelter",
    genre: "Action",
    year: 2026,
    Image: "images/shelter.jpg",
    description:
      "Michael Mason is a former elite government assassin for a shadowy MI6 unit known as the “Black Kites.” Seeking to escape his violent past, he lives in total isolation on a remote island off the coast of Scotland.",
    downloadUrl: "https://myfzmovies.com/episode-download/download-movie-5644/",
  },
  {
    id: 22,
    title: "Osiris",
    genre: "Action",
    year: 2025,
    Image: "images/osiris.webp",
    description:
      "Special Forces commandos are abducted mid-operation by a mysterious spacecraft and, upon awakening, find themselves prey to a relentless alien race in a fight for survival.",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-5054/",
  },
  {
    id: 23,
    title: "The Last Showgirl",
    genre: "Drama",
    year: 2024,
    Image: "images/last showgirl.webp",
    description:
      "When the glittering Las Vegas revue she has headlined for decades announces it will soon close, a glamorous showgirl must reconcile with the decisions she’s made and the community she has built as she plans her next act.",
    downloadUrl:
      "https://www.lulacloud.com/d/YDjARJNNv21-the-last-showgirl-2024-awafim-tv-mkv",
  },
  {
    id: 24,
    title: "Bad Boas",
    genre: "Action, Comedy, Crime",
    year: 2025,
    Image: "images/bad boas.webp",
    description:
      "A dedicated special investigator is forced to team up with a reckless demoted ex-detective to hunt down a killer in this buddy cop comedy.",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-4944/",
  },
  {
    id: 25,
    title: "A Lagos Love Story",
    genre: "Romance, Drama",
    year: 2025,
    Image: "images/lagos love story.webp",
    description:
      "When she’s hired to plan a huge festival in Lagos, Promise unexpectedly finds herself falling for the brash Afrobeats star at the center of it all.",
    downloadUrl:
      "https://www.lulacloud.com/d/jExQxdjBj09-a-lagos-love-story-2025-awafim-tv-mkv",
  },
  {
    id: 26,
    title: "Everybody Loves Jenifa",
    genre: "Action, Comedy",
    year: 2024,
    Image: "images/everybody loves.jpg",
    description:
      "Jenifa must navigate through jealousy and suspicion when her philanthropy position is threatened by her new neighbour in the estate. ",
    downloadUrl: "https://fzmovies.ng/episode-download/download-movie-5214/",
  },
  {
    id: 27,
    title: "The Waiter",
    genre: "Drama",
    year: 2024,
    Image: "images/waiterpost.png",
    description:
      "Happy-go-lucky but down-on-his-luck as Akpos resumes at Crystal Hotel for a day-job as a waiter. He has been hired by a private firm as part of the catering team for the minister of poverty alleviation and her well-heeled colleagues who are launching a scheme to aid the poor.",
    downloadUrl:
      "https://loadedfiles.org/32abfc10b9177541/The.Waiter.2024.1080p.x265.AAC",
  },
  {
    id: 28,
    title: "After 30 ",
    genre: "Drama",
    year: 2025,
    Image: "images/after 30.webp",
    description:
      "Four Nigerian women over 30 navigate love, friendship, and societal pressure to settle down. Balancing careers, growth, and evolving relationships, they challenge norms in a world that often defines women by status. ",
    downloadUrl:
      "https://www.fzmovies.media/2025/05/after-30-movie-download.html",
  },
  {
    id: 29,
    title: "Sniper: G.R.I.T. ",
    genre: "Action,",
    year: 2023,
    Image: "images/sniper grit.webp",
    description:
      "When an international terrorist cult threatens global political stability and kidnaps a fellow agent, Ace Sniper Brandon Beckett and the newly-formed Global Response & Intelligence Team – or G.R.I.T. – led by Colonel Stone must travel across the world",
    downloadUrl:
      "https://www.lulacloud.com/d/QZlIKFfvH87-sniper-g-r-i-t-2023-awafim-tv-mkv",
  },
  {
    id: 30,
    title: "The Herd",
    genre: "Drama",
    year: 2025,
    Image: "images/herd.jpg",
    description:
      "The Herd Nigerian movie tells the story of a couple whose joyous wedding day suddenly turns into a harrowing nightmare.",
    downloadUrl: "https://mysmartmedia.com.ng/movies/the-herd/",
  },
  {
    id: 31,
    title: "A Minecraft Movie",
    genre: "Drama",
    year: 2025,
    Image: "images/min.webp",
    description:
      "Four misfits find themselves struggling with ordinary problems when they are suddenly pulled through a mysterious portal into the Overworld, a bizarre, cubic wonderland that thrives on imagination. ",
    downloadUrl:
      "https://hot7movies.com/2025/05/14/a-minecraft-movie-2025-download/",
  },
  {
    id: 32,
    title: "Love Stuck",
    genre: " Romance",
    year: 2024,
    Image: "images/love stuck.webp",
    description:
      "When Toy, the prankster, gets trapped in a time loop, he repeats New Year’s Eve over and over again. ",
    downloadUrl:
      "https://www.lulacloud.com/d/HFMryRWtS99-love-stuck-2024-awafim-tv-mkv",
  },
  {
    id: 33,
    title: "The Greatest Hits",
    genre: "Drama, Romance",
    year: 2024,
    Image: "images/greatest hit.webp",
    description:
      "Harriet finds art imitating life when she discovers certain songs can transport her back in time – literally.",
    downloadUrl:
      "https://www.lulacloud.com/d/xdhSdAxkA30-the-greatest-hits-2024-awafim-tv-mkv",
  },
  {
    id: 34,
    title: "Life In A Year",
    genre: "Drama, Romance, Love",
    year: 2020,
    Image: "images/life in a.webp",
    description:
      "A 17 year old finds out that his girlfriend is dying, so he sets out to give her an entire life, in the last year she has left.",
    downloadUrl: "https://fzmovie.org/",
  },
  {
    id: 35,
    title: "Blue Story",
    genre: "Action, Drama, Romance",
    year: 2019,
    Image: "images/blue story.webp",
    description:
      "Blue Story is a tragic tale of a friendship between Timmy and Marco, two young boys from opposing postcodes. ",
    downloadUrl:
      "https://www.lulacloud.com/d/UrdSIKhuc82-blue-story-2019-awafim-tv-mp4",
  },
  {
    id: 36,
    title: "Finding Love In Saint Lucia ",
    genre: "Comedy, Romance",
    year: 2024,
    Image: "images/finding love.jpg",
    description:
      "An Ornithologist and a Journalist partner up to save an endangered bird species in the jungle of Santa Lucia. They immediately fall in love with the nature, and in the process, they’ll also fall in love with each other.",
    downloadUrl:
      "https://www.lulacloud.com/d/hNwWmqpdF63-from-paradise-with-love-2024-awafim-tv-mkv",
  },
  {
    id: 37,
    title: "Irish Wish",
    genre: "Romance, Comedy",
    year: 2024,
    Image: "images/irish wish.webp",
    description:
      "Maddie’s dream guy is days away from marrying her best friend when a wish for true love made on an ancient stone in Ireland magically alters her fate.",
    downloadUrl:
      "https://www.lulacloud.com/d/svmfSxjiV77-irish-wish-2024-awafim-tv-mkv",
  },
  {
    id: 38,
    title: "Freedom",
    genre: " Action, Romance, Drama",
    year: 2024,
    Image: "images/freedom.webp",
    description:
      "Inspired by the true events of one of France’s most notorious non-violent robbers, Bruno Sulak, in the 1980s.",
    downloadUrl:
      "https://www.lulacloud.com/d/LDRYkCXwP70-freedom-2024-awafim-tv-mkv",
  },
  {
    id: 39,
    title: "His & Hers",
    genre: "Romance",
    year: 2024,
    Image: "images/his hers.webp",
    description:
      "Lawyers Mark and Dana are the perfect married couple until they find themselves on opposite sides of a highly public divorce case involving a warring reality show couple.",
    downloadUrl:
      "https://www.lulacloud.com/d/GlmstLnVE51-his-hers-2024-awafim-tv-mkv",
  },
  {
    id: 40,
    title: "Falling Like Snowflakes",
    genre: "Romance",
    year: 2024,
    Image: "images/falling like snowflakes.jpg",
    description:
      "A photographer determined to complete her exhibit by capturing a rare photo of a 12-sided snowflake, enlists the help of a childhood friend and they go on a mission they’ll never forget.",
    downloadUrl:
      "https://www.lulacloud.com/d/BZrsCvRJN65-falling-like-snowflakes-2024-awafim-tv-mkv",
  },
  {
    id: 41,
    title: "Falling Together",
    genre: "Drama, Romance",
    year: 2024,
    Image: "images/falling together.jpg",
    description:
      "Natalie tries to bring feuding neighbour’s together in her new condo building. Her unexpected ally is the building’s super who prefers to avoid getting involved.",
    downloadUrl:
      "https://www.lulacloud.com/d/UVfibCiQh47-falling-together-2024-awafim-tv-mkv",
  },

  {
    id: 42,
    title: "Snowy With A Chance Of Christmas",
    genre: "Comedy, Romance",
    year: 2024,
    Image: "images/snowy christmas.jpg",
    description:
      "In order to save her local TV station, a weatherwoman goes big with her daily on-air holiday challenges, hoping to boost viewership. ",
    downloadUrl:
      "https://www.lulacloud.com/d/MaEUoEJmy17-snowy-with-a-chance-of-christmas-2024-awafim-tv-mkv",
  },
  {
    id: 43,
    title: "Christmas, Love And Fudge",
    genre: "Romance, Comedy",
    year: 2024,
    Image: "images/christmas, love fudge.jpg",
    description:
      "Pastry chef Amanda and entrepreneur Simon team up to recreate a famous fudge recipe for the Big Holiday Pastry Show. As they race against time, holiday love begins to bloom between the unlikely pair.",
    downloadUrl:
      "https://www.lulacloud.com/d/lhooKhNnO84-christmas-love-and-fudge-2024-awafim-tv-mkv",
  },
  {
    id: 44,
    title: "Candid About Love",
    genre: "Comedy, Romance",
    year: 2023,
    Image: "images/candid about.jpg",
    description:
      "Laura, a gallery assistant and wannabe fine art photographer, is finally promised a spot in a Newcomer’s Showcase – but only if she can get a reclusive artist, Shane, to premiere his newest photographs at the gallery.",
    downloadUrl:
      "https://www.lulacloud.com/d/LCJpmAOOR77-candid-about-love-2023-awafim-tv-mkv",
  },
  {
    id: 45,
    title: "When I Met You In Tokyo",
    genre: "Romance",
    year: 2023,
    Image: "images/met in tokyo.jpg",
    description:
      "Azon, a feisty and bubbly woman known for the generosity of her heart, meets Joey, a divorcee who still harbors the scars of his ex-wife’s infidelity.",
    downloadUrl:
      "https://www.lulacloud.com/d/ZDczNzGsM16-when-i-met-you-in-tokyo-2023-awafim-tv-mkv",
  },
  {
    id: 46,
    title: "Past Lives",
    genre: " Drama, Romance",
    year: 2023,
    Image: "images/past lives.webp",
    description:
      "Nora and Hae Sung, two childhood friends, are reunited in New York for one fateful week as they confront notions of destiny, love, and the choices that make a life.",
    downloadUrl:
      "https://downloadwella.com/fiojfylwcgxq/Past.Lives.(NKIRI.COM).2023.WEBRip.DOWNLOADED.FROM.NKIRI.COM.mkv.html",
  },
  {
    id: 47,
    title: "Three Dates to Forever",
    genre: "Comedy, Romance",
    year: 2023,
    Image: "images/three date.jpg",
    description:
      "Kathy Rae is a hard-working presenter whose drive and talent has made her a popular radio host. John Reed is a carefree tech entrepreneur who’s more interested in hosting parties. ",
    downloadUrl:
      "https://www.lulacloud.com/d/JZwYzeFpZ65-three-dates-to-forever-2023-awafim-tv-mkv",
  },
  {
    id: 48,
    title: "Wish You Were Here",
    genre: "Romance, Drama",
    year: 2025,
    Image: "images/wish you were.jpg",
    description:
      "Charlotte finds herself in a rut, searching for a spark that seems just out of reach.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzcloud.site/wp-content/uploads/netnaijamoviesdownload-file/2025/02/Wish_You_Were_Here_(2025)_(Fzmovie.co.za).mkv",
  },
  {
    id: 49,
    title: "Honeymoon Crasher",
    genre: "Comedy",
    year: 2025,
    Image: "images/honeymoon.webp",
    description:
      "When his fiancée dumps him at the altar for her ex, a young man is left with no alternative but to go on his romantic honeymoon with his mother.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://www.lulacloud.com/d/tIhbCtCgY48-honeymoon-crasher-2025-awafim-tv-mkv",
  },
  {
    id: 50,
    title: "An Unexpected Valentine",
    genre: "Comedy, Romance",
    year: 2025,
    Image: "images/unexpected.webp",
    description:
      "A chance encounter on Valentine’s Day brings Hannah and Finn together as they race through New York City to return a lost engagement ring and save one couple’s special day.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzcloud.site/wp-content/uploads/netnaijamoviesdownload-file/2025/02/An_Unexpected_Valentine_(2025).mkv",
  },
  {
    id: 51,
    title: "My Fault: London ",
    genre: "Romance, Drama",
    year: 2025,
    Image: "images/my fault.webp",
    description:
      "When Noah’s mother, Ella, falls in love with the very wealthy William, the two move from America to London to live with William and his son Nick.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://www.lulacloud.com/d/pDUjqGnht87-my-fault-london-2025-awafim-tv-mkv",
  },
  {
    id: 52,
    title: "My Oxford Year",
    genre: "Romance, Comedy, Drama",
    year: 2025,
    Image: "images/oxford.webp",
    description:
      "An ambitious American fulfilling her dream of studying at Oxford falls for a charming Brit hiding a secret that may upend her perfectly planned life.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies1.co.za/wp-content/uploads/2025/08/My.Oxford.Year.2025.mkv",
  },
  {
    id: 53,
    title: " Sketch",
    genre: "Comedy",
    year: 2025,
    Image: "images/sketch.jpg",
    description:
      "When a young girl’s sketchbook falls into a strange pond, her drawings come to life—chaotic, real, and on the loose.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://downloadwella.com/tuz7ev0j3wss/Sketch.(NKIRI.COM).2024.WEBRip.DOWNLOADED.FROM.NKIRI.COM.mkv.html",
  },
  {
    id: 54,
    title: "Wicked ",
    genre: "Romance, Drama",
    year: 2024,
    Image: "images/wickkkked.jpg",
    description:
      "In the land of Oz, ostracized and misunderstood green-skinned Elphaba is forced to share a room with the popular aristocrat Glinda at Shiz University.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Wicked.2024",
  },
  {
    id: 55,
    title: "Wicked: For Good",
    genre: "Romance",
    year: 2025,
    Image: "images/wicked.webp",
    description:
      "As an angry mob rises against the Wicked Witch, Glinda and Elphaba will need to come together one final time.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Wicked.For.Good.2025",
  },
  {
    id: 56,
    title: "Now You See Me: Now You Don’t",
    genre: "Action",
    year: 2025,
    Image: "images/now you see3.webp",
    description:
      "The original Four Horsemen reunite with a new generation of illusionists to take on powerful diamond heiress Veronika Vanderberg, who leads a criminal empire built on money laundering and trafficking.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Now.You.See.Me.Now.You.Dont.2025",
  },
  {
    id: 57,
    title: "Now You See Me 2 ",
    genre: "Action",
    year: 2016,
    Image: "images/now youuu1.webp",
    description:
      "One year after outwitting the FBI and winning the public’s adulation with their mind-bending spectacles, the Four Horsemen resurface only to find themselves face to face with a new enemy .",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Now.You.See.Me.2.2016",
  },

  {
    id: 58,
    title: "Now You See Me",
    genre: "Action",
    year: 2013,
    Image: "images/now.webp",
    description:
      "An FBI agent and an Interpol detective track a team of illusionists who pull off bank heists during their performances and reward their audiences with the money.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Now.You.See.Me.2013",
  },
  {
    id: 59,
    title: "Under Fire",
    genre: "Action, Comedy,",
    year: 2022,
    Image: "images/under fire.webp",
    description:
      "Story unfolds in the scorching heat of the Mexico border, where rival drug dealers Griff and Abbott arrive at a remote drop point for a routine drug deal. But when the exchange goes down, both reveal undercover badges — Griff is FBI, Abbott is DEA — and neither knew they were working the same case.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=fzcloud.site/download/Under.Fire.2025",
  },
  {
    id: 60,
    title: "Not Without Hope",
    genre: "Drama",
    year: 2025,
    Image: "images/not without.webp",
    description:
      "A group of friends’ fishing boat capsizes off the coast of Mexico and they’re left alone stranded at sea and struggling for survival.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Not.Without.Hope.2025",
  },
  {
    id: 61,
    title: "Oscar Shaw",
    genre: "Action",
    year: 2026,
    Image: "images/oscar shaw.webp",
    description:
      "After retiring from the police force, a relentless detective haunted by the tragic loss of his closest friend sets out on a perilous quest for vengeance.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Scar.Shaw.2025",
  },
  {
    id: 62,
    title: "The Winning Ticket",
    genre: "Comedy, Drama",
    year: 2024,
    Image: "images/winning ticket.webp",
    description:
      "A happy family lives a simple life when their youngest daughter prays for them to win the lotto. Their lives change drastically when they do.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/The.Winning.Ticket.2024",
  },
  {
    id: 63,
    title: "The Rip",
    genre: "Action, Drama",
    year: 2026,
    Image: "images/the rip.webp",
    description:
      "Trust frays when a team of Miami cops discovers millions in cash inside a run-down stash house, calling everyone — and everything — into question.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/The.Rip.2026",
  },
  {
    id: 64,
    title: "People We Meet on Vacation ",
    genre: "Romance, Comedy, Drama",
    year: 2026,
    Image: "images/meet in vacation.webp",
    description:
      "Poppy’s a free spirit. Alex loves a plan. After years of summer vacations, these polar-opposite pals wonder if they could be a perfect romantic match.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/People.We.Meet.On.Vacation.2026",
  },
  {
    id: 65,
    title: "The Tank",
    genre: "Action",
    year: 2025,
    Image: "images/tank.webp",
    description:
      "A German Tiger tank crew is sent on a dangerous mission to rescue the missing officer Paul von Hardenburg from a top-secret bunker behind enemy lines.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/The.Tank.2025",
  },
  {
    id: 66,
    title: "Unseen Enemy",
    genre: "Action",
    year: 2025,
    Image: "images/unseen enemy.webp",
    description:
      "An isolated private investigator is convinced by a friend to come out of hiding to help find her missing sister, putting him back in reach by those who want his family dead.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Unseen.Enemy.2025",
  },
  {
    id: 67,
    title: " Can You Hear Me?",
    genre: "Romance",
    year: 2025,
    Image: "images/can you hear.webp",
    description:
      "A fallen WWI American soldier strikes a divine bargain to reunite with his bride in England. As he resumes life unaware he’s a ghost, love and loss blur.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Can.You.Hear.Me.2025",
  },
  {
    id: 68,
    title: "Beauty from Pain",
    genre: "Romance, Drama",
    year: 2025,
    Image: "images/beauty from pain.webp",
    description:
      "After a devastating heartbreak, an aspiring musician escapes to Australia. She agrees to a no-strings romance with a billionaire winemaker.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Beauty.From.Pain.2025",
  },
  {
    id: 69,
    title: "The Long Game",
    genre: "Drama",
    year: 2025,
    Image: "images/long.webp",
    description:
      "Ambitious young actress Holly Sloan agrees to help her boyfriend Richard Metzger scam Hollywood legend Mariah McKay, but the two women strike up an unlikely friendship instead.",
    downloadUrl:
      "https://fzmovies.web.za/wp-content/themes/kadence/download-handler.php?file=2026%2F01%2FThe.Long.Game.2025.mkv&exp=1769432938&token=f4d6b252f4b0d01fdd6089c997afb81aff3b533811c1a71dedd3884503073da0&slug=The.Long.Game.2025",
  },
  {
    id: 70,
    title: "Risqué",
    genre: "Action",
    year: 2025,
    Image: "images/risque.webp",
    description:
      "Fired from a strip club, a vengeful dancer masterminds a high-stakes heist with fellow strippers to take down the corrupt boss and the men who underestimate them.",
    downloadUrl:
      "https://fzmovie.co.za/generate-link-page?link=https://fzmovies.web.za/download/Risque.2025",
  },
];
