const PAGES = [
    {
    type: "memory",
    bg: "#EADFFF",
    message: "Hi CUTIE baby",
    images: []
  },
  {
    type: "question",
    bg: "#EADFFF",
    question: "This was taken when we went to VR mall 🛍️. What did I tease you for your outfit?",
    image:"images/q1.jpeg",
    answers: ["popeyes", "popeyes outfit", "popeyes dress","popeye's", "popeye's outfit", "popeye's dress","popeyes waiter","popeye's waiter"],
    correctSticker: "images/right.png",
    wrongSticker: "images/wrong.png"
  },
  {
    type: "memory",
    bg: "#EADFFF",
    message: "You wore popeyes outfit :)))) ❤️ 😂",
    images: ["images/page1.jpeg"]
  },
  {
    type: "question",
    bg: "#DDF3E5",
    question: "What is the name of the snooker place in Navalur we always go? 🎱",
    answers: ["YM Fun Atti", "YM funatti", "YM fun atti", "ym fun atti","YM"],
    image:"images/q2.jpeg",
    correctSticker: "images/right.png",
    wrongSticker: "images/wrong.png"
  },
  {
    type: "memory",
    bg: "#DDF3E5",
    message: "YM Fun Atti 🎱\nI am 1000% sure you don't remember this place 😂 But we have spent a lot of time here playing snooker ❤️. In fact it no longer exists now. 😢",
    images: ["images/page2.png"]
  },
  {
    type: "question",
    bg: "#CCEAF2",
    question: "What color pant was I wearing when we first met in MUN? 👔",
    answers: ["grey", "gray", "grey pant", "gray pant", "grey pants", "gray pants","Grey", "Gray", "Grey pant", "Gray pant", "Grey pants", "Gray pants"],
    image:"images/q3.jpeg",
    correctSticker: "images/right.png",
    wrongSticker: "images/wrong.png"
  },
  {
    type: "memory",
    bg: "#CCEAF2",
    message: "I was wearing a grey pant when we first met in MUN 😄 I still remember the day we met and how you were so cute, and I noticed you missed a belt loop ❤️",
    images: ["images/page3.jpeg"]
  },
  {
    type: "question",
    bg: "#D9E8FF",
    question: "When we went to Goa we took this 🌴. What country was the lady who took it from?",
    answers: ["Italy", "italy", "Italy", "ITALY"],
    image:"images/q4.jpeg",
    correctSticker: "images/right.png",
    wrongSticker: "images/wrong.png"
  },
  {
    type: "memory",
    bg: "#D9E8FF",
    message: "Yes, it is Italy! 🇮🇹 The place we will surely go together one day. ✈️❤️",
    images: ["images/page4.png"]
  },
  {
    type: "question",
    bg: "#F3E1FF",
    question: "You are my blanket baby 🥰💋\nBut where was this taken?",
    answers: ["citadines", "Citadines"],
    image:"images/q5.jpeg",
    correctSticker: "images/right.png",
    wrongSticker: "images/wrong.png"
  },
  {
    type: "memory",
    bg: "#F3E1FF",
    message: "Yes, Citadines! 🏨✨",
    images: ["images/page5.png"]
  },
  {
    type: "memory",
    bg: "#FFDCCC",
    message: "We literally had soooo much fun, baby! 😂 Remember the BLUETOOTH?",
    images: ["images/file5.png"]
  },
  {
    type: "memory",
    bg: "#FFF4C9",
    message: "Anyways baby, I love the way you are smart and creative. The discussions we have and the fights too are all golden. ✨🧠❤️",
    images: ["images/file6.jpeg"]
  },
  {
    type: "memory",
    bg: "#FFE8C7",
    message: "I love the way you are quirky and nerdy at the same time. 🤓💕",
    images: ["images/file3.png"]
  },  
  {
    type: "memory",
    bg: "#FFDDE4",
    message: "You are the cutest and sweetest baby I know. 🥺💕",
    images: ["images/file1.png"]
  },
  {
    type: "memory",
    bg: "#FFF0CE",
    message: "You are not just cute but hot too. 🔥😍",
    images: ["images/page1.png"]
  },
  {
    type: "memory",
    bg: "#FFE7D6",
    message: "Every time I see you this is how I feel 😍🍔 — admiring your beauty and feeling ready to snack.\nPS: It is a Temp burger",
    images: ["images/file7.jpeg"]
  },
  {
    type: "memory",
    bg: "#DDF4F1",
    message: "I want to see the world with you 🌍❤️ Enjoy the beauty of the place—and your behind 😏",
    images: ["images/file8.jpeg"]
  },
  {
    type: "memory",
    bg: "#F4DFF0",
    message: "I love you sooo much that it is literally out of this world. 🌍💫❤️",
    images: ["images/file4.jpeg"]
  },
  {
    type: "memory",
    bg: "#FFD9E2",
    message: "Happy birthday, baby! 🎉🎂💕",
    images: ["images/file9.jpeg"]
  },
  {
    type: "memory",
    bg: "#E6DFF5",
    message: "Now we are same age baby! ",
    images: ["images/file10.jpeg"]
  },
  {
    type: "memory",
    bg: "#E1F1D4",
    message: "You are the cutest runner I know. 🏃‍♀️💨❤️",
    images: ["images/file11.jpeg"]
  },
  {
    type: "memory",
    bg: "#DCE7F7",
    message: "And you are now in your influencer era 📸✨. \n PS: hint hint",
    images: ["images/file12.jpeg"]
  },
  {
    type: "memory",
    bg: "#FCE1CF",
    message: "I love you soo soo much baby! 🥰 💋\n To celebrating more and more bdays with you!",
    images: ["images/file13.jpeg"]
  },
  {
    type: "memory",
    bg: "#E8F3DC",
    message: "Ummah baby",
    images: ["images/file14.jpeg"]
  },
  {
    type: "memory",
    bg: "#F1DDEA",
    message: "May god bless you with all the happiness and love in the world. 🥰💖",
    images: ["images/file15.jpeg"]
  },
  {
    type: "memory",
    bg: "#136474",
    message: "A website by Adharsh",
    images: ["images/right.png"]
  }
];

let current = 0;
let unlocked = {};

function render() {
  const p = PAGES[current];
  document.body.style.background = p.bg;

  let html = "";

  if (p.type === "question") {
    html = `
      <div class="center">
        ${p.image ? `<img class="question-image" src="${p.image}">` : ""}
        <h2>${p.question}</h2>
        <input id="answer" placeholder="Your answer...">
        <button onclick="checkAnswer()">Submit ❤️</button>
        <div id="feedback"></div>
      </div>
    `;
  }

  if (p.type === "memory") {
    html = `
      <div class="center">
        <p>${p.message}</p>
        <div class="gallery">
          ${p.images.map(img => `<img src="${img}">`).join("")}
        </div>
        ${current < PAGES.length - 1 ? '<button id="next-button" class="next-button" type="button" onclick="next()">Next →</button>' : ""}
      </div>
    `;
  }

  document.getElementById("app").innerHTML = html;
}

function checkAnswer() {
  const p = PAGES[current];
  const answer = document.getElementById("answer").value
    .trim().toLowerCase().replace(/\s+/g, " ");

  if (!answer) return;

  const correct = p.answers.some(
    a => a.trim().toLowerCase().replace(/\s+/g, " ") === answer
  );

  const feedback = document.getElementById("feedback");

  document.body.classList.remove("correct", "wrong");
  void document.body.offsetWidth;

  document.body.classList.add(correct ? "correct" : "wrong");

  const sticker = correct ? p.correctSticker : p.wrongSticker;

  feedback.innerHTML = `
    <img class="sticker" src="${sticker}">
    ${correct ? '<button type="button" class="next-button" onclick="next()">Next →</button>' : ""}
  `;

  if (correct) {
    document.getElementById("answer").disabled = true;
  }
}

function next() {
  if (PAGES[current]?.type === "question" && !unlocked[current]) return;

  if (current < PAGES.length - 1) {
    current++;
    render();
  }
}

// Unlock question pages when answered correctly.
const originalCheckAnswer = checkAnswer;

checkAnswer = function() {
  originalCheckAnswer();
  if (document.getElementById("answer")?.disabled) {
    unlocked[current] = true;
  }
};

render();
