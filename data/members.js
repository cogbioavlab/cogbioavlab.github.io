/* LAB MEMBERS. To add someone, copy one { ... } block, paste it in the right group, and edit it.
   photo:  file name inside images/members/ (leave it out to show the first letter instead)
   role:   job title, if any
   email, phone: optional, shown in the person's box to everyone who visits
   interests: research interests, shown in the person's box (optional)
   achievements: awards and contests, shown in the person's box (optional)
   papers: papers outside the lab's own list, shown in the person's box (optional). Lab papers go in publications.js
   links:  website, scholar, researchgate, orcid, linkedin, github  (all optional)
   degree: write it like "BSc (session 2021-22)". Current members are put in session blocks from this
   topics: used by the filter buttons on the Lab page
   To move someone to Alumni, cut the block and paste it under "alumni". */
const MEMBERS = {
  pi: [
    { name: "Md Mahbub E Noor", photo: "noor.jpg", role: "Assistant Professor", degree: "PhD (ongoing)",
      email: "mmenoor@bu.ac.bd", phone: "01718916201", /* remove the phone part to hide your number */
      about: ["I am an Assistant Professor of Computer Science and Engineering at the University of Barishal and the principal investigator of the CogBioAV Lab. My students and I use AI to make speech clearer, detect fake voices, and support healthcare, with a special interest in the Bengali language.",
              "If you are curious and ready to learn step by step, you are welcome to join us."],
      links: { website: "https://bu.ac.bd/department/CSE/profile/MHBCSE", scholar: "https://scholar.google.com/citations?user=m1-ncl4AAAAJ&hl=en",
               researchgate: "https://www.researchgate.net/profile/Md-Mahbub-E-Noor", linkedin: "https://www.linkedin.com/in/md-mahbub-e-noor/" } },
  ],

  current: [
    { name: "Lija Moni", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Md Mahruf Alam", photo: "mahruf.jpg", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"],
      links: { website: "https://portfoliominisowad.netlify.app/", linkedin: "https://www.linkedin.com/in/md-mahruf-alam-sowad-397aaa309/", github: "https://github.com/miniSOWAD" } },
    { name: "Sourav Debnath", photo: "sourav.jpg", degree: "BSc (session 2021-22)",
      about: ["Robust AI-generated speech detection using self-supervised learning"], topics: ["Deepfake audio"],
      interests: ["Speech and audio intelligence", "AI-generated speech and deepfake detection", "Self-supervised learning", "Natural language processing (NLP)"],
      links: { researchgate: "https://www.researchgate.net/profile/Sourav-Debnath-27", orcid: "https://orcid.org/0009-0001-2222-5222", github: "https://github.com/SOURAVcse9" } },
    { name: "Md. Rayhanul Islam Rony", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Md. Ibrahim Ali", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Md. Nazmul Hasan", degree: "BSc (session 2021-22)",
      about: ["Optimizing ML/DL models"], topics: ["ML/DL methods"] },
    { name: "Shaida Khanom Sharna", photo: "sharna.jpg", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"],
      links: { website: "https://shaidakhanom.netlify.app/", linkedin: "https://www.linkedin.com/in/shaida-khanom-sharna", github: "https://github.com/swarnacse19" } },
    { name: "Abdus Sakur", photo: "sakur.jpg", degree: "BSc (session 2021-22)",
      about: ["Dysarthric speech severity assessment using ML/DL models"], topics: ["Dysarthric speech"] },
    { name: "Md. Rasel Hossain", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Margia Rowshon Mabin", photo: "mabin.jpg", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"],
      links: { linkedin: "https://www.linkedin.com/in/margia-rowshon-795882313/", github: "https://github.com/meezu15" } },
    { name: "Mahmudul Hasan Niaji", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Rafi Shahriar Polok", degree: "BSc (session 2021-22)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Sathi Das", photo: "sathi.jpg", degree: "BSc (session 2021-22)",
      about: ["Bengali voice conversion"], topics: ["Voice conversion"],
      interests: ["Pathological speech", "Emotion recognition", "Target extraction"],
      links: { github: "https://github.com/dasdola" } },
    { name: "Arafat Rahman Sijan", photo: "sijan.jpg", degree: "BSc (session 2023-24)",
      about: ["Adversarial noise attacks and fast detection methods on audio"], topics: ["Audio security"],
      interests: ["Adversarial AI and LLM security", "Audio adversarial attacks and speech enhancement", "Offensive and defensive cybersecurity", "Unsupervised learning"],
      achievements: ["35th of 6,744 teams, Hack The Box Cyber Apocalypse CTF 2026 (Team Mutex19)", "148th of 589, Hack The Box Global Cyber Skills Benchmark 2026", "Youth Empowerment Fund grant, EU and Global Youth Mobilization (2026)"],
      papers: [
        { title: "Causal Machine Learning for Infrastructure Investment Efficiency in Environmental Management: A Double Machine Learning and Causal Forest Approach", venue: "ICNDIA 2026, IEEE", author: "Third author", link: "https://doi.org/10.1109/ICNDIA68971.2026.11794183" },
        { title: "Sustainability-Driven Unsupervised Learning for Municipal Waste Management Archetype Discovery", venue: "IC2PCT 2026, IEEE", author: "Fourth author", link: "https://doi.org/10.1109/IC2PCT68894.2026.11584412" },
      ],
      links: { website: "https://portfolio-mocha-beta-56.vercel.app/", linkedin: "https://www.linkedin.com/in/arafat-rahman-sijan/", github: "https://github.com/AR-Sijan" } },
    { name: "Baishakhi Bir", degree: "BSc (session 2020-21)",
      about: ["Deepfake audio detection using ML/DL"], topics: ["Deepfake audio"] },
    { name: "Shantanu Mandal", photo: "shantanu.jpg", degree: "BSc (session 2020-21)",
      about: ["Deepfake audio detection using ML/DL"], topics: ["Deepfake audio"],
      interests: ["Machine Learning", "Deep Learning", "Audio Detection", "Image Processing"],
      links: { website: "https://shantanu-mandal-cse.netlify.app", researchgate: "https://www.researchgate.net/profile/Shantanu-Mandal-7", orcid: "https://orcid.org/0009-0003-8217-1101", linkedin: "https://www.linkedin.com/in/shantanu-mandal-11916a459" } },
    { name: "Md. Ahad", photo: "ahad.jpg", degree: "BSc (session 2020-21)",
      about: ["Speech enhancement using ML/DL"], topics: ["Speech enhancement"],
      interests: ["Speech enhancement", "Audio signal processing", "Distributed systems", "Parallel computing"],
      achievements: ["ICPC Asia Dhaka regionalist, three times (2024, 2025, 2026)", "NCPC finalist (2023)", "Codeforces Expert (maximum rating 1696)", "CodeChef 4-star (maximum rating 1833)"],
      links: { website: "https://mdahad.netlify.app/", researchgate: "https://www.researchgate.net/profile/Md-Ahad-16", orcid: "https://orcid.org/0009-0008-7814-9792", linkedin: "https://www.linkedin.com/in/ahad041/", github: "https://github.com/Ahad-41" } },
    { name: "Mosa. Tahira Akteri Anee", photo: "anee.jpg", degree: "BSc (session 2020-21)",
      about: ["Deepfake audio detection using ML/DL"], topics: ["Deepfake audio"],
      links: { website: "https://tahiraanee.vercel.app/", researchgate: "https://www.researchgate.net/profile/Tahira-Anee", orcid: "https://orcid.org/0009-0000-2895-8104", linkedin: "https://www.linkedin.com/in/tahiraanee/" } },
    { name: "Md. Shariful Islam", degree: "BSc (session 2020-21)",
      about: ["Speech enhancement using ML/DL"], topics: ["Speech enhancement"] },
    { name: "Nabiha Taieba Nuha", degree: "BSc (session 2018-19), MSc (session 2022-23)",
      about: ["Predicting mental health conditions", "Deepfake audio detection using ML/DL"], topics: ["Deepfake audio", "Healthcare AI"] },
    { name: "Md. Tariqul Islam", photo: "tariqul.jpg", degree: "BSc (session 2018-19), MSc (session 2022-23)",
      about: ["Autism spectrum detection using multi-modal features", "Speech enhancement using ML/DL"], topics: ["Speech enhancement", "Healthcare AI"] },
    { name: "Md Moniruzzaman", photo: "moniruzzaman.jpg", degree: "MSc (session 2022-23)",
      about: ["Deepfake Bengali speech detection"], topics: ["Deepfake audio"],
      interests: ["Speech enhancement", "Bengali speech recognition"],
      links: { linkedin: "https://www.linkedin.com/in/mdmoniruzzamanbu", github: "https://github.com/zamanmonirbu" } },
    { name: "Sanjida Haque", degree: "MSc (session 2022-23)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Sadia Islam Shajne", degree: "MSc (session 2022-23)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Hridoy Krishna Bepari", degree: "MSc (session 2022-23)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Sourav Saha", degree: "MSc (session 2022-23)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
    { name: "Faisal Mia", degree: "MSc (session 2022-23)",
      about: ["Speech processing using ML/DL"], topics: ["Speech processing"] },
  ],

  /* This group appears on the page and in the menu as soon as someone is added. */
  technical: [
  ],

  alumni: [
    { name: "Md. Tarikul Islam Sumon", photo: "sumon.jpg", role: "Software Engineer", degree: "MSc (session 2021-22)",
      about: ["Audio-based danger detection systems"], topics: ["Audio events"] },
    { name: "Sadia Afrin Tarin", photo: "tarin.jpg", degree: "MSc (session 2021-22)",
      about: ["Deepfake audio detection"], topics: ["Deepfake audio"] },
    { name: "Sakline Mustak", role: "Software Engineer", degree: "BSc in CSE (session 2017-18)",
      about: ["Building an application for speech enhancement"], topics: ["Speech enhancement"] },
    { name: "Md Fayjullah", degree: "BSc (session 2018-19)",
      about: ["Bengali audio-visual speech recognition"], topics: ["Audio-visual speech"] },
    { name: "Deepanwita Roy", photo: "deepanwita.jpg", degree: "BSc (session 2019-20)",
      about: ["Dysarthric speech classification using deep learning models"], topics: ["Dysarthric speech"] },
  ],

  collaborators: [
    { name: "Deblina Mazumder Setu", degree: "MSc (session 2021-22)",
      about: ["LLMs for education", "Healthcare fraud detection"], topics: ["Healthcare AI", "Language models"] },
    { name: "Md. Minhaz Ul Islam (Moon)", photo: "minhaz.jpg", role: "Lecturer in CSE at UGV", degree: "MSc (session 2021-22)",
      about: ["Bengali audio-visual speech processing", "Dysarthric speech classification and severity assessment"], topics: ["Audio-visual speech", "Dysarthric speech"] },
    { name: "Md Rahat", photo: "rahat.jpg", role: "Software Engineer", degree: "MSc (session 2021-22)",
      about: ["Works on biomedical topics", "Helped develop the lab website"], topics: ["Healthcare AI"],
      links: { website: "https://rahatcse5bu.vercel.app", scholar: "https://scholar.google.com/citations?user=WRNwx2UAAAAJ", linkedin: "https://linkedin.com/in/rahatcse5bu", github: "https://github.com/rahatcse5bu" } },
  ],
};
