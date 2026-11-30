function Animal(hebrewName, key, imageFile, soundFile, fact, tone) {
  this.hebrewName = hebrewName;
  this.key = key;                          // המקש במקלדת שמשמיע את החיה
  this.imageFile = imageFile;
  this.fact = fact;
  this.tone = tone;                       
  this.sound = new Audio(soundFile);      

  // משמיעה את הקול מההתחלה
  this.play = function () {
    this.sound.currentTime = 0;            // חוזרים לתחילת הקובץ, כך שאפשר ללחוץ שוב ושוב
    var promise = this.sound.play();
    if (promise !== undefined) {
      promise.catch(function () {          // Promise.catch – אם ההשמעה נחסמה או שהקובץ חסר
        console.log("לא ניתן להשמיע את הקול");
      });
    }
  };

  // עוצרת את הקול
  this.stop = function () {
    this.sound.pause();
    this.sound.currentTime = 0;
  };
}

// רשימת החיות
var animals = [
  new Animal("אריה", "1", "lion.svg", "lion.mp3",
    "האריה הוא החתול היחיד שחי בלהקה, והשאגה שלו נשמעת למרחק קילומטרים.", "tone-3"),
  new Animal("פיל", "2", "elephant.svg", "elephant.mp3",
    "הפיל משתמש בחדק כדי לשתות, להרים דברים ולהשמיע קול חצוצרה.", "tone-4"),
  new Animal("קוף", "3", "monkey.svg", "monkey.mp3",
    "קופים חיים בקבוצות ומתקשרים ביניהם בקולות, בהבעות פנים ובמחוות.", "tone-1"),
  new Animal("תוכי", "4", "parrot.svg", "parrot.mp3",
    "תוכים יכולים ללמוד לחקות צלילים, ואפילו מילים של בני אדם.", "tone-7"),
  new Animal("צפרדע", "5", "frog.svg", "frog.mp3",
    "הצפרדע שומעת בעזרת עור תוף שנמצא בצדי הראש שלה.", "tone-8"),
  new Animal("נחש", "6", "snake.svg", "snake.mp3",
    "נחשים קולטים ריחות בעזרת הלשון המפוצלת שלהם.", "tone-5"),
  new Animal("נמר", "7", "tiger.svg", "tiger.mp3",
    "לכל נמר יש דוגמת פסים ייחודית, כמו טביעת אצבע.", "tone-6"),
  new Animal("ינשוף", "8", "owl.svg", "owl.mp3",
    "ינשופים יכולים לסובב את הראש עד כ-270 מעלות.", "tone-2")
];


var music = new Audio("jungle-music.mp3");   // מנגינת הרקע
music.loop = true;                                  // חוזרת שוב ושוב
var musicOn = true;                                 // האם המשתמש רוצה מוזיקה
var currentVolume = 0.8;                            // עוצמה כללית (0 עד 1)
var playedHistory = [];                             // שמות החיות שהושמעו, לפי הסדר
var MAX_HISTORY_SHOWN = 6;                          // כמה פריטים מוצגים ברשימה


// יוצרת כרטיס לכל חיה ומוסיפה אותו לרשת של Bootstrap
function renderAnimals() {
  var html = "";
  for (var animal of animals) {
    html += '<div class="col-6 col-md-4 col-lg-3">' +
      '<button type="button" class="' + cardClass(animal, false) + '" id="card-' + animal.key + '">' +
      '<span class="key-badge">' + animal.key + '</span>' +
      '<span class="animal-art"><img src="' + animal.imageFile + '" alt="' + animal.hebrewName + '"></span>' +
      '<span class="animal-name">' + animal.hebrewName + '</span>' +
      '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' +
      '</button></div>';
  }
  document.getElementById("animal-grid").innerHTML = html;

  // מחברים מאזינים לכל כרטיס
  for (var item of animals) {
    attachCardClick(item);
    attachSoundEnded(item);
  }
}

// בונה את שם המחלקות של הכרטיס: תמיד animal-card + הגוון, ובזמן השמעה גם playing
function cardClass(animal, isPlaying) {
  var text = "animal-card " + animal.tone;
  if (isPlaying) {
    text += " playing";
  }
  return text;
}

// פונקציה נפרדת כדי שכל כרטיס "יזכור" את החיה שלו (בלולאה עם var כל הכרטיסים היו חולקים משתנה אחד)
function attachCardClick(animal) {
  document.getElementById("card-" + animal.key).addEventListener("click", function () {
    playAnimal(animal);
  });
}


// האירוע "ended": נורה אוטומטית כשקובץ קול מסיים להתנגן. כשהקול מסתיים מורידים את ההדגשה מהכרטיס
function attachSoundEnded(animal) {
  animal.sound.addEventListener("ended", function () {
    setPlaying(animal, false);
  });
}


// הפונקציה המרכזית: נקראת מלחיצה על כרטיס, מלחיצת מקש ומכפתור אקראי
function playAnimal(animal) {
  animal.play();
  setPlaying(animal, true);
  showNowPlaying(animal);
  addToHistory(animal);
}

// מדליקה / מכבה את מצב "מושמע עכשיו" בכרטיס (הצבע, גלי הקול והאנימציה מוגדרים ב-CSS)
function setPlaying(animal, isPlaying) {
  document.getElementById("card-" + animal.key).className = cardClass(animal, isPlaying);
}

// מציגה בפאנל העליון את החיה שהושמעה
function showNowPlaying(animal) {
  document.getElementById("now-playing").innerHTML =
    '<div class="now-content">' +
    '<span class="now-art ' + animal.tone + '"><img src="' + animal.imageFile + '" alt="' + animal.hebrewName + '"></span>' +
    '<div><h2>' + animal.hebrewName + '</h2><p class="mb-0">' + animal.fact + '</p></div>' +
    '</div>';
}

// שומרת במערך ומציגה את ההשמעות האחרונות (החדשה למעלה)
function addToHistory(animal) {
  playedHistory.push(animal.hebrewName);
  document.getElementById("counter").innerHTML = playedHistory.length;
  document.getElementById("history-empty").style.display = "none";

  var html = "";
  var shown = 0;
  for (var i = playedHistory.length - 1; i >= 0; i--) {
    if (shown === MAX_HISTORY_SHOWN) {
      break;
    }
    html += "<li>" + playedHistory[i] + "</li>";
    shown++;
  }
  document.getElementById("history-list").innerHTML = html;
}

// לחיצה על מקש במקלדת
function onKeyDown(event) {
  // ★ event.key – מכיל את המקש שנלחץ (למשל "3"). הפרמטר event נשלח אוטומטית למאזין
  if (event.repeat) {
    return;                         // החזקת מקש לחוץ לא משמיעה שוב ושוב
  }
  if (event.key === "0") {
    stopAll();
    return;
  }
  for (var animal of animals) {
    if (animal.key === event.key) {
      playAnimal(animal);
    }
  }
}

function playRandom() {
  var index = Math.floor(Math.random() * animals.length);
  playAnimal(animals[index]);
}

function stopAll() {
  for (var animal of animals) {
    animal.stop();
    setPlaying(animal, false);
  }
}


function updateMusicButton() {
  var button = document.getElementById("music-btn");
  if (musicOn) {
    button.innerHTML = "השתקת מוזיקה";
  } else {
    button.innerHTML = "הפעלת מוזיקה";
  }
}

// מנסה להפעיל את מנגינת הרקע כשהעמוד נטען
function startMusicOnLoad() {
  music.volume = currentVolume * 0.4;       // הרקע שקט יותר מקולות החיות
  var promise = music.play();
  if (promise !== undefined) {
    promise.catch(function () {
      // הדפדפן אינו מרשה השמעה לפני אינטראקציה של המשתמש: מציגים הודעה וממתינים ללחיצה או למקש
      document.getElementById("music-hint").style.display = "block";
      document.addEventListener("click", startMusicAfterGesture);
      document.addEventListener("keydown", startMusicAfterGesture);
    });
  }
}

function startMusicAfterGesture() {
  if (musicOn) {
    music.play();
  }
  document.getElementById("music-hint").style.display = "none";
  document.removeEventListener("click", startMusicAfterGesture);     // מאזין חד-פעמי
  document.removeEventListener("keydown", startMusicAfterGesture);
}

function toggleMusic() {
  if (musicOn) {
    music.pause();
    musicOn = false;
  } else {
    music.play();
    musicOn = true;
  }
  updateMusicButton();
}

// סליידר העוצמה: ערך בין 0 ל-100, וב-Audio העוצמה היא בין 0 ל-1
function onVolumeChange() {
  currentVolume = document.getElementById("volume").value / 100;
  music.volume = currentVolume * 0.4;
  for (var animal of animals) {
    animal.sound.volume = currentVolume;
  }
}

// מצב לילה: מחליפים את ה-className של ה-body, וה-CSS עושה את השאר
function toggleNight() {
  var button = document.getElementById("night-btn");
  if (document.body.className === "night") {
    document.body.className = "";
    button.innerHTML = "מצב לילה";
  } else {
    document.body.className = "night";
    button.innerHTML = "מצב יום";
  }
}


renderAnimals();
onVolumeChange();                                   // קובעים את העוצמה ההתחלתית לכל הקולות

document.addEventListener("keydown", onKeyDown);
document.getElementById("music-btn").addEventListener("click", toggleMusic);
document.getElementById("volume").addEventListener("input", onVolumeChange);
document.getElementById("random-btn").addEventListener("click", playRandom);
document.getElementById("stop-btn").addEventListener("click", stopAll);
document.getElementById("night-btn").addEventListener("click", toggleNight);

// בטעינת העמוד: מנגינת רקע
window.addEventListener("load", startMusicOnLoad);
