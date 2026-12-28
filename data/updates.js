/* NEWS, RESOURCES, TEACHING and ALBUM. Remove the two slashes in front of an example to use it. */
const NEWS = [
  // { date: "2027-01-15", title: "Paper accepted at ...", text: "One or two sentences.", link: "https://..." },
];

/* WHAT STUDENTS CAN EXPLORE, shown on the home page. To remove a topic you can't supervise, delete its line.
   topics: must match "topics" in members.js. The number of people is counted from there;
   with topics: [] the card says "Open topic". */
const EXPLORE = [
  { title: "Speech enhancement", icon: "wave-square", topics: ["Speech enhancement"], text: "Remove noise for clearer calls, hearing aids and speech recognition." },
  { title: "Deepfake detection", icon: "user-secret", topics: ["Deepfake audio"], text: "Catch fake voices used in scams and false news." },
  { title: "Healthcare AI", icon: "heart-pulse", topics: ["Healthcare AI"], text: "Study speech, facial expressions, cough and heart sounds to support early diagnosis." },
  { title: "Assistive technology", icon: "ear-listen", topics: ["Dysarthric speech"], text: "Help people with speech or hearing difficulties communicate." },
  { title: "Audio-visual AI", icon: "eye", topics: ["Audio-visual speech", "Audio events"], text: "Read lips, recognise emotion and detect danger from sound and video." },
  { title: "Bengali speech recognition", icon: "microphone-lines", topics: [], text: "Turn Bengali speech into text, even in noisy places." },
  { title: "Audio security", icon: "shield-halved", topics: ["Audio security"], text: "Find weaknesses in voice systems and defend them against attacks." },
  { title: "Audio forensics", icon: "magnifying-glass", topics: [], text: "Make unclear recordings easier to hear and check if they are genuine, to support investigations." },
];

const RESOURCES = [
  { title: "Bengali Speech Enhancement Dataset", label: "Dataset, Kaggle",
    text: "15,000 pairs of noisy and reference Bengali speech recordings for training and testing speech enhancement models. Built from a subset of the OpenSLR 53 Bengali corpus.",
    link: "https://www.kaggle.com/datasets/mdmahbubenoor/bengali-openslr-noisy-data-for-speech-enhancement" },
  // { title: "Dataset name", label: "Dataset", text: "What it is and who can use it.", link: "https://..." },
];

/* Courses taught by the principal investigator.
   A course with a link gets its own card (text and has are shown on it). A course without one goes in "Other courses". */
const TEACHING = [
  { code: "MATH 3205", name: "Data Science and Machine Learning", has: "14 lectures, 17 labs, 3 practice classes",
    text: "For beginners: Python, data handling and charts up to a working spam detector, then regression, classification and clustering.",
    link: "https://mahbubnoor.github.io/data-science-and-machine-learning/" },
  { code: "CSE 4105", name: "System Programming", has: "15 lectures, 15 labs, 10-class short course",
    text: "Assemblers, linkers and loaders, the ELF format, the Linux kernel, system calls, memory, files and drivers.",
    link: "https://mahbubnoor.github.io/Introduction-to-system-programming/" },
  { code: "CSE 3107", name: "Numerical Methods", has: "25 lectures with labs and live code",
    text: "Worked solutions step by step, with Python and C programs that students can edit and run in the page.",
    link: "https://mahbubnoor.github.io/Numerical-Method/" },
  { code: "CSE 2205", name: "Data Communication", has: "14 lectures, 13 labs, videos",
    text: "Signals and media, analog and digital conversion, multiplexing, switching, the data link layer and wireless.",
    link: "https://mahbubnoor.github.io/Data-Communication/" },
  { code: "CSE 6505", name: "Speech Recognition", level: "MSc" },
  { code: "CSE 6904", name: "Natural Language Processing", level: "MSc" },
  { code: "CSE 4201", name: "Digital Image Processing" },
  { code: "CSE 1101", name: "Introduction to Computer Systems" },
];

const ALBUM = [
  // { photo: "images/album/file-name.jpg", caption: "Lab meeting, January 2027" },
];
