const creators = [
  {
    name: "Dhruv Rathee", handle: "@dhruvrathee", mark: "DR", avatar: "assets/channels/dhruv.jpg", channel: "https://www.youtube.com/@dhruvrathee",
    videos: [
      ["_8djYqYTPeE", "India's GHOST Village | How 80,000 People Vanished in Kuldhara?"],
      ["8TtKl742Fkw", "Why Modi Govt is SCARED of Cockroach Party?"],
      ["7nGN11DW-b0", "Aliens CONFIRMED? America releases UFO Files"],
      ["lstCjVoCRmM", "Inside Sri Lanka's Mysterious Jungle"],
      ["TlppYYh-Gwc", "India's BIGGEST Exam Fraud"]
      ,
      ["XL8jKNKbzss", "Reality of GHOST Cruise Ship"]
    ], key: "dhruv"
  },
  {
    name: "Mohak Mangal", handle: "@mohak_mangal", mark: "MM", avatar: "assets/channels/mohak.jpg", channel: "https://www.youtube.com/@mohak_mangal",
    videos: [
      ["Dq6dBoFor00", "India's Crorepati Farmers"],
      ["pZvHab9WY54", "Exposing India's Wildest University: Galgotias"],
      ["ZfwkjbH1AYU", "Why is Saudi Secretly Funding Pakistan?"],
      ["sUtIT72qle0", "What Happened in Bengal and Tamil Nadu?"],
      ["ZsqCbfeuKk8", "India Did What 99% of Countries Failed At"]
    ], key: "mohak"
  },
  {
    name: "Thugesh", handle: "@Thugesh", mark: "T", avatar: "assets/channels/thugesh.jpg", channel: "https://www.youtube.com/@Thugesh",
    videos: [
      ["YjXJ5ipH850", "My Reply to Allen Choudhary Roast!"],
      ["CSqv-8UoaC4", "Stop This Cringe Show Now!"],
      ["B-ChqgEzvLU", "IPL 2026 Roast!"],
      ["D1ynWRZSnHw", "Battlegrounds Show Exposed!"],
      ["iqDDTtebIdA", "Samay Raina Exposed By Shaktimaan!"]
    ], key: "thugesh"
  },
  {
    name: "Sarthak Reacts", handle: "@sarthakreactss", mark: "SR", avatar: "assets/channels/sarthak.jpg", channel: "https://www.youtube.com/@sarthakreactss",
    videos: [
      ["N-V3PWbfKz0", "Amit Kilhor Got Savaged! | Meme Review"],
      ["WRFzSymtglU", "Inside the CJP Protest at Jantar Mantar"],
      ["9qEVmDVM2T8", "Funniest Modi Memes ft. Pulkit"],
      ["zVTGwm0BnS0", "CockRoach Janata Party Memes Are Crazy!"],
      ["iOWMsnU3jOE", "We Couldn't Stop Laughing At This | Meme Review"]
    ], key: "sarthak"
  },
  {
    name: "Think School", handle: "@ThinkSchool", mark: "TS", avatar: "assets/channels/thinkschool.jpg", channel: "https://www.youtube.com/@ThinkSchool",
    videos: [
      ["C_OZ-jpW8hA", "How Switzerland Went From Poor to Infinite Money"],
      ["ZgPZ6pbxuXA", "The $1 Trillion Anthropic IPO"],
      ["_Uj6BXaQx9I", "How Vikas Khanna Changed His Fortune"],
      ["h3Tv7t-zn2o", "India's Dirty Goldmine"],
      ["-gy78kmy0Jg", "Why Honest Politicians Can't Win Elections"]
    ], key: "thinkschool"
  },
  {
    name: "Raj Shamani", handle: "@rajshamani", mark: "RS", avatar: "assets/channels/raj.jpg", channel: "https://www.youtube.com/@rajshamani",
    videos: [
      ["6FNRVY2vYXw", "Inside India's Bureaucracy"],
      ["uokt0pavxhM", "Secret Handwriting Tricks for Wealth and Success"],
      ["lacFcgcHx6I", "Billionaire Brain, Anxiety and Addictions"],
      ["sGpc8-f2e8U", "Imtiaz Ali on Love, Heartbreak and Filmmaking"],
      ["sdMHVIcPGwg", "Liquor Business Secrets in India"]
    ], key: "raj"
  },
  {
    name: "Anoop", handle: "@rajshamani", mark: "RS", avatar: "assets/channels/raj.jpg", channel: "https://www.youtube.com/@rajshamani",
    videos: [
      ["6FNRVY2vYXw", "Inside India's Bureaucracy"],
      ["uokt0pavxhM", "Secret Handwriting Tricks for Wealth and Success"],
      ["lacFcgcHx6I", "Billionaire Brain, Anxiety and Addictions"],
      ["sGpc8-f2e8U", "Imtiaz Ali on Love, Heartbreak and Filmmaking"],
      ["sdMHVIcPGwg", "Liquor Business Secrets in India"]
    ], key: "raj"
  }
];

const youtubeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1C.5 9 .5 12 .5 12s0 3 .5 4.9A3 3 0 0 0 3.1 19c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.9.5-4.9s0-3-.5-4.9ZM9.7 15.2V8.8l5.8 3.2-5.8 3.2Z"/></svg>';

const list = document.querySelector('#creator-list');
list.innerHTML = creators.map((creator, index) => {
  const cards = creator.videos.map(([id, title]) => `
    <a class="thumbnail" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" title="${title}">
      <img src="assets/channels/${creator.key}-${id}.jpg" alt="${title}" loading="lazy">
    </a>`).join('');
  return `<article class="creator-row">
    <div class="creator-info">
      <a class="avatar" href="${creator.channel}" target="_blank" rel="noopener" aria-label="Visit ${creator.name} on YouTube"><img src="${creator.avatar}" alt="${creator.name} channel logo"></a>
      <div class="channel-icon">${creator.mark}</div>
      <div class="creator-meta"><h3>${creator.name} <span>◆</span></h3><p>${creator.handle}</p><a class="subscribe" href="${creator.channel}?sub_confirmation=1" target="_blank" rel="noopener">${youtubeIcon} Subscribe</a></div>
    </div>
    <div class="thumb-track" data-track="${index}">${cards}</div>
  </article>`;
}).join('');

document.querySelectorAll('.carousel-controls button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.thumb-track').forEach(track => track.scrollBy({ left: Number(button.dataset.direction) * 213, behavior: 'smooth' }));
  });
});

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.desktop-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.querySelector('.theme-toggle').addEventListener('click', () => document.body.classList.toggle('light'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.desktop-nav a').forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%' });
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
