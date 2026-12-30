document.addEventListener("DOMContentLoaded", () => {
  const TXT = "TOMORROW X TOGETHER";
  const OR = "Olivia Rodrigo";
  const AG = "Ariana Grande";

  const songs = [
    ["Sweet Boy", "Malcolm Todd"], ["Storm is...", TXT], ["JUST A DREAM", "Yel"],
    ["Housewife", "Tate McRae"], ["purple", OR], ["Hate It or Love It", TXT],
    ["Touch the Sky", TXT], ["Sweetest Escape", TXT], ["Angel Bite", TXT],
    ["Animal", "KATSEYE"], ["big feelings", AG], ["pretty isn’t pretty", OR],
    ["KGB", "ADÉLA"], ["never get over me", AG], ["maggots for brains", OR],
    ["Cornfield Chase", "Hans Zimmer"], ["セツナハナビ (Setsuna Hanabi)", TXT],
    ["oh well", AG], ["the boy is mine", AG], ["the cure", OR],
    ["Nicole Kidman", "ADÉLA"], ["bad idea right?", OR], ["Second Best", "Laufey"],
    ["A Lovely Night", "Ryan Gosling, Emma Stone"], ["Baby Wassup?", "YEONJUN"],
    ["Masterpiece", "LNGSHOT"], ["drop dead", OR], ["Hola", "Gemini"], ["my way", OR],
    ["Higher Love", TXT], ["Body & Soul (feat. Biig Piig)", "Emotional Oranges, Biig Piig"],
    ["Mia & Sebastian’s Theme", "Justin Hurwitz"], ["u + me = <3", OR],
    ["serena joy", OR], ["warning signs (interlude)", AG], ["petal", AG],
    ["hate that i made you love me", AG], ["Ain't In LA", "ADÉLA"], ["F4ck 4ever", "Angèle"],
    ["Fantasize", "ADÉLA"], ["SexOnTheBeat", "ADÉLA"],
    ["Friday I'm In Love - Live From Glastonbury", "Olivia Rodrigo, Robert Smith"],
    ["Up & Away", "LNGSHOT"], ["freak", AG], ["Boys", "ADÉLA"], ["Delulu", "KiiiKiii"],
    ["Don’t Smile", "Sabrina Carpenter"], ["ballad of a homeschooled girl", OR],
  ];

  const TIME_ZONE = "America/Los_Angeles"; // your time, not the visitor's
  const SONG_SECONDS = 210;                // about 3.5 minutes per song
  const SESSION_SECONDS = 30 * 60;         // listening happens in 30-minute blocks

  // Turns text into a repeatable "random" number from 0 to 1
  function seeded(text) {
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function myTime() {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE, hourCycle: "h23",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
      }).formatToParts(new Date()).map(p => [p.type, p.value])
    );
    return {
      date: `${parts.year}-${parts.month}-${parts.day}`,
      hour: Number(parts.hour),
      seconds: parts.hour * 3600 + parts.minute * 60 + Number(parts.second),
    };
  }

  // A different shuffle every day, with no repeats until the list runs out
  function shuffled(date) {
    return songs
      .map((song, i) => ({ song, order: seeded(`${date}-song-${i}`) }))
      .sort((a, b) => a.order - b.order)
      .map(x => x.song);
  }

  function update() {
    const el = document.getElementById("currentlyListening");
    if (!el) return;

    const { date, hour, seconds } = myTime();

    let chance = 0;                              // asleep: 11pm to 7am
    if (hour >= 12 && hour < 22) chance = 0.7;   // music hours
    else if (hour >= 7 && hour < 23) chance = 0.15; // awake, occasional listening

    const session = Math.floor(seconds / SESSION_SECONDS);
    if (seeded(`${date}-session-${session}`) >= chance) {
      el.textContent = chance === 0 ? "Probably asleep ..." : "Not listening to anything right now";
      return;
    }

    const list = shuffled(date);
    const [title, artist] = list[Math.floor(seconds / SONG_SECONDS) % list.length];

    const song = document.createElement("b");
    song.textContent = title;
    const by = document.createElement("b");
    by.textContent = artist;
    el.replaceChildren("Currently vibing to ", song, " by ", by);
  }

  update();
  setInterval(update, 10000);
});