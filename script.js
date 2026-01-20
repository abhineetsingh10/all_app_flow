const TASKS = {
  discovery_sentence: {
    title: "Discovery Sentence",
    img: "images/01_Discovery Content_Sentence.png"
  },
  discovery_word: {
    title: "Discovery Word",
    img: "images/02_Discovery Content_Word.png"
  },
  discovery_letter: {
    title: "Discovery Letter",
    img: "images/03_Discovery Content_Letter.png"
  },
    letter_train: {
    title: "Letter Train",
    img: "images/04_Beginner 1 (F1)_Letter Train.png"
  },
    letter_train2: {
    title: "Letter Train 2",
    img: "images/05_Beginner 1 (F1)_Letter Train 2.png"
  }
  ,
  letter_hunt: {
    title: "Letter Hunt",
    img: "images/06_Beginner 1 (F1)_Letter Hunt.png"
  },
  a1_f1: {
    title: "a1_Letter Hunt",
    img: "images/07_Beginner 1 (F1) - A1_Letter Recognition.png"
  }
  ,
  syllable_clap: {
    title: "Syllable Clap",
    img: "images/08_Beginner (F2)-P1_Syllable Clap.png"
  },
  letter_speed: {
    title: "Letter Speed",
    img: "images/09_Beginner (F3)_Letter_Speed.png"
  },
  letter_sequence: {
    title: "Letter Sequence",
    img: "images/10_Beginner (F3)-P1_Letter Sequence.gif"
  },
  syllable_clapping: {
    title: "Syllable Clapping",
    img: "images/Unavailable.jpg"
  },
  word_hunt: {
    title: "Word Hunt",
    img: "images/M1_Word Hunt.png"
  },
  sound_hunt: {
    title: "Sound Hunt",
    img: "images/Unavailable.jpg"
  },
  word_speaking: {
    title: "Word Speaking",
    img: "images/M1_Word Speaking.gif"
  },
  bingo_cards: {
    title: "Bingo Cards",
    img: "images/M2_BingoCards.gif"
  },

  phrase_reading1: {
    title: "Phrase Reading 1",
    img: "images/M3_L1_Phrase Reading.png"
  },

  phrase_reading2: {
    title: "Phrase Reading 2",
    img: "images/M3_L2_Phrase Reading.png"
  },
  repeat_phrase: {
    title: "Repeat Phrase",
    img: "images/M3_P1_Repeat Phrase.png"
  },

  m3_s1_phrase_reading: {
    title: "M3 S1 Phrase Reading",
    img: "images/M3_S1_Phrase Reading.png"
  },

  fill_in_blank: {
    title: "Fill in the Blank",
    img: "images/M4_P1_Fill in the Blank.png"
  },

  form_sentence: {
    title: "Form a Sentence",
    img: "images/M4_P2_Form a Sentence.png"
  },

  read_image: {
    title: "Read the Image",
    img: "images/M4_P2_Form a Sentence.png"
  },

  read_aloud: {
    title: "Read Aloud",
    img: "images/M4_Read Aloud.png"
  }

};

const tooltip = document.getElementById("tooltip");
const title = document.getElementById("tooltip-title");
const img = document.getElementById("tooltip-img");

document.querySelectorAll(".hotspot").forEach(h => {

  h.addEventListener("mouseenter", e => {
    const task = TASKS[h.dataset.task];
    if (!task) return;

    title.textContent = task.title;
    img.src = task.img;

    tooltip.style.display = "block";
    tooltip.style.left = e.pageX + 15 + "px";
    tooltip.style.top = e.pageY + 15 + "px";
  });

  h.addEventListener("mousemove", e => {
    tooltip.style.left = e.pageX + 15 + "px";
    tooltip.style.top = e.pageY + 15 + "px";
  });

  h.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
  });

});