/* All practice content. Texts and questions are original — they are NOT copied from the class test. */

window.QUIZZES = {
  reading1: {
    title: "Reading 1 – The Garden on the Roof",
    article: {
      title: "The Garden on the Roof",
      paragraphs: [
        "Daniel Cohen lives in a big city. In his neighborhood, most families live in tall buildings, and there is no land to grow food. Fresh vegetables are sold in the stores, but they are very expensive, so many families eat the same meal every day. Daniel saw that this was not good for the children.",
        "So Daniel and his friends opened a garden on the roof of an old office building. The Roof Garden is not like other gardens. First, nobody works alone. Every person joins a team, and each team takes care of one part of the garden. Second, the gardeners don't keep the vegetables for themselves. They put them in big baskets in front of the building, and anyone can take what they need for free.",
        "Lina is fifteen, and she goes to the garden after school every day. She doesn't want to be a farmer, and she doesn't get any money for her work. \"I come because I like to help my neighbors,\" she says. \"And every day, I learn something new about plants.\"",
        "The gardeners don't ask for money because many neighbors can't pay for vegetables. They give them away because they want everyone in the neighborhood to eat healthy food. Daniel also has a big dream. He hopes the children from the garden will open new gardens in other parts of the city when they grow up. Then more people will have fresh food, and the city will be a better place."
      ]
    },
    sections: [
      {
        title: "Answer the questions",
        instr: "Read the article and answer the questions.",
        items: [
          { type: "mc", q: "What was the main problem in Daniel's neighborhood? (paragraph 1)",
            options: ["The stores in the neighborhood were closed.", "Many families could not easily get fresh vegetables.", "The children did not like to eat vegetables.", "The buildings in the city were too tall."], answer: 1 },
          { type: "open", q: "What makes the Roof Garden special? Write two things. (paragraph 2)", lines: 2,
            accept: [["team|together|part|nobody works alone"], ["free|basket|anyone|keep|for themselves"]],
            model: ["Everybody works in a team, and each team takes care of one part of the garden.", "The vegetables are free – people can take them from baskets in front of the building."] },
          { type: "mc", q: "Why does Lina spend time in the garden? (paragraph 3)",
            options: ["She wants to earn money for her family.", "She wants to be a farmer in the future.", "She enjoys helping people and learning new things.", "Her school says all students must go there."], answer: 2 },
          { type: "open", q: "Complete the sentences. (paragraph 4)", lines: 2,
            labels: ["The gardeners don't ask for money because …", "They give the vegetables away because they want …"],
            accept: [["can't pay|cannot pay|don't have|not have|poor|expensive"], ["everyone|everybody|neighbo|healthy|eat"]],
            model: ["… many neighbors can't pay for vegetables.", "… everyone in the neighborhood to eat healthy food."] },
          { type: "open", q: "What does Daniel hope will happen in the future? (paragraph 4)", lines: 1,
            accept: [["new garden|open|other (parts|places)|more (people|gardens)|fresh food"]],
            model: ["The children will grow up and open new gardens in other parts of the city, so more people will have fresh food."] }
        ]
      }
    ]
  },

  reading2: {
    title: "Reading 2 – Three Days on Mount Hope",
    article: {
      title: "Three Days on Mount Hope",
      paragraphs: [
        "Every summer, Mr. Barak guides a group of teenagers on a journey up Mount Hope. He started the trips ten years ago. At that time, he saw that many young people stayed at home all day and didn't know the teenagers from other villages. He wanted to give them a chance to meet new people.",
        "The journey is unusual. The teenagers get into teams of four, and each team plans its own meals. They carry all their food and water on their backs. Nobody can use a phone, except the guide, who has one for emergencies.",
        "On the second day, the teams came to a wide river with no bridge. Omar, a shy boy, was afraid of the water. \"I can't do it,\" he said. But his teammates held his hands, and they crossed together. On the other side, Omar realized something: some things are possible only with a team.",
        "On the third day, the teams reached the top. They were tired but very happy. \"The view was amazing,\" Omar says, \"but the best part was the people.\" Now Omar has friends in four different villages, and he joins the journey again every summer."
      ]
    },
    sections: [
      {
        title: "Answer the questions",
        instr: "Read the article and answer the questions.",
        items: [
          { type: "mc", q: "Why did Mr. Barak start the journey? (paragraph 1)",
            options: ["He wanted to find new jobs for teenagers.", "He wanted teenagers from different villages to meet.", "He wanted to build a new road up the mountain.", "He wanted to teach teenagers how to cook."], answer: 1 },
          { type: "open", q: "Write two things that the teams do, or can't do, on the journey. (paragraph 2)", lines: 2,
            accept: [["meal|food|water|carry|phone|plan|team"], ["meal|food|water|carry|phone|plan|team"]],
            model: ["They plan their own meals / carry their food and water.", "They can't use phones (only the guide can, for emergencies)."] },
          { type: "mc", q: "What did Omar realize at the river? (paragraph 3)",
            options: ["Rivers are never dangerous.", "He doesn't like to climb mountains.", "Some things are possible only with the help of a team.", "He prefers to walk alone."], answer: 2 },
          { type: "open", q: "Complete the sentences. (paragraph 4)", lines: 2,
            labels: ["At the top, the teenagers felt …", "Omar says the best part of the journey was …"],
            accept: [["tired|happy"], ["people|friends|team"]],
            model: ["… tired but very happy.", "… the people."] },
          { type: "open", q: "How did the journey change Omar's life? (paragraph 4)", lines: 1,
            accept: [["friend|village|again|join|every summer"]],
            model: ["Now he has friends in four different villages, and he joins the journey again every summer."] }
        ]
      }
    ]
  },

  vocab: {
    title: "Vocabulary Practice",
    sections: [
      {
        title: "Part A – Circle the correct answer",
        instr: "Choose the word that fits the sentence.",
        items: [
          { type: "mc", q: "We need a … to cross the river.", options: ["bridge", "salt"], answer: 0 },
          { type: "mc", q: "Can you … the fish while I'm away?", options: ["feed", "form"], answer: 0 },
          { type: "mc", q: "Our tour … knows every street in the old city.", options: ["guide", "village"], answer: 0 },
          { type: "mc", q: "Liam is … in space. He wants to be an astronaut.", options: ["interested", "foreign"], answer: 0 },
          { type: "mc", q: "I … hot soup in winter, not cold juice.", options: ["climb", "prefer"], answer: 1 },
          { type: "mc", q: "Don't touch the fire! It is …", options: ["dangerous", "usual"], answer: 0 },
          { type: "mc", q: "I … a message from my aunt every Sunday.", options: ["join", "receive"], answer: 1 },
          { type: "mc", q: "The bakery is … the bank.", options: ["according to", "next to"], answer: 1 },
          { type: "mc", q: "It was a long … from the north to the south.", options: ["journey", "choice"], answer: 0 },
          { type: "mc", q: "Suddenly I … that I forgot my keys at home.", options: ["realized", "imagined"], answer: 0 },
          { type: "mc", q: "Snow is rare in our country, so it is … to see it.", options: ["main", "unusual"], answer: 1 },
          { type: "mc", q: "Please … this form with your name and address.", options: ["fill in", "depend on"], answer: 0 }
        ]
      },
      {
        title: "Part B – Complete the sentences",
        instr: "Choose the correct word from the box.",
        bank: ["variety", "main", "climb", "team", "certain", "meal", "amazing", "bowl", "depend on", "theater"],
        items: [
          { type: "select", q: "The fruit shop has a … of fruits: apples, pears and mangoes.", answer: "variety" },
          { type: "select", q: "This is the … road in our city. Cars from every part of town use it.", answer: "main" },
          { type: "select", q: "Let's … that tree and look at the view!", answer: "climb" },
          { type: "select", q: "Our basketball … practices three times a week.", answer: "team" },
          { type: "select", q: "I'm not … which bus goes to the beach.", answer: "certain" },
          { type: "select", q: "We had a big … of pasta and salad for dinner.", answer: "meal" },
          { type: "select", q: "The painting is so beautiful. It's …!", answer: "amazing" },
          { type: "select", q: "Put the cereal in a … and add some milk.", answer: "bowl" },
          { type: "select", q: "Our picnic … the weather. If it rains, we stay home.", answer: "depend on" },
          { type: "select", q: "My uncle sells tickets at the … on Dizengoff Street.", answer: "theater" }
        ]
      }
    ]
  },

  grammar: {
    title: "Grammar Practice",
    sections: [
      {
        title: "Part A – Parts of speech",
        instr: "What is the part of speech of the word in bold?",
        items: [
          { type: "mc", q: "My grandmother makes a delicious **meal** every Friday.", options: ["noun", "verb", "adjective"], answer: 0, row: true },
          { type: "mc", q: "Please **follow** the guide and don't run.", options: ["noun", "verb", "adjective"], answer: 1, row: true },
          { type: "mc", q: "Be **careful**! The floor is wet.", options: ["noun", "verb", "adjective"], answer: 2, row: true },
          { type: "mc", q: "Rami joins a chess **club** after school.", options: ["noun", "verb", "adjective"], answer: 0, row: true },
          { type: "mc", q: "She **fixes** bicycles in her father's shop.", options: ["noun", "verb", "adjective"], answer: 1, row: true },
          { type: "mc", q: "It is a **dangerous** road at night.", options: ["noun", "verb", "adjective"], answer: 2, row: true },
          { type: "mc", q: "We **prefer** pizza to salad.", options: ["noun", "verb", "adjective"], answer: 1, row: true },
          { type: "mc", q: "The old **bridge** is closed today.", options: ["noun", "verb", "adjective"], answer: 0, row: true }
        ]
      },
      {
        title: "Part B – Present Simple: choose",
        instr: "Circle the correct answer.",
        items: [
          { type: "mc", q: "My cousin … in a small village.", options: ["live", "lives"], answer: 1, row: true },
          { type: "mc", q: "The students … a guide for the trip.", options: ["need", "needs"], answer: 0, row: true },
          { type: "mc", q: "Dana … a heavy bag to school.", options: ["carry", "carries"], answer: 1, row: true },
          { type: "mc", q: "We … dinner together every evening.", options: ["eat", "eats"], answer: 0, row: true },
          { type: "mc", q: "The bus … next to my school.", options: ["stop", "stops"], answer: 1, row: true },
          { type: "mc", q: "My brothers … our neighbors on Saturdays.", options: ["help", "helps"], answer: 0, row: true },
          { type: "mc", q: "Ben always … the news with his dad.", options: ["watch", "watches"], answer: 1, row: true },
          { type: "mc", q: "Our teacher … the computer when it doesn't work.", options: ["fix", "fixes"], answer: 1, row: true },
          { type: "mc", q: "The children … the hill after lunch.", options: ["climb", "climbs"], answer: 0, row: true },
          { type: "mc", q: "Tamar and her sister … English together.", options: ["study", "studies"], answer: 0, row: true },
          { type: "mc", q: "My uncle … math at a high school.", options: ["teach", "teaches"], answer: 1, row: true },
          { type: "mc", q: "I … a book before bed.", options: ["read", "reads"], answer: 0, row: true }
        ]
      },
      {
        title: "Part C – Present Simple: write the verb",
        instr: "Complete the sentences with the correct form of the verb in brackets. Use the Present Simple.",
        items: [
          { type: "fill", q: "My mother ___ (work) in an office.", answer: ["works"] },
          { type: "fill", q: "The bird ___ (fly) across the river.", answer: ["flies"] },
          { type: "fill", q: "My friends ___ (play) soccer on Fridays.", answer: ["play"] },
          { type: "fill", q: "Our neighbor ___ (wash) his car every week.", answer: ["washes"] },
          { type: "fill", q: "The baby ___ (sleep) after lunch.", answer: ["sleeps"] },
          { type: "fill", q: "I ___ (like) lemon in my tea.", answer: ["like"] },
          { type: "fill", q: "Rina ___ (try) new food on every trip.", answer: ["tries"] },
          { type: "fill", q: "The guide ___ (go) in front of the group.", answer: ["goes"] }
        ]
      },
      {
        title: "Part D – do / does / don't / doesn't",
        instr: "Circle the correct answer.",
        items: [
          { type: "mc", q: "… your sister live near the school?", options: ["Do", "Does"], answer: 1, row: true },
          { type: "mc", q: "I … like salty food.", options: ["don't", "doesn't"], answer: 0, row: true },
          { type: "mc", q: "What time … they usually get up?", options: ["do", "does"], answer: 0, row: true },
          { type: "mc", q: "Our cat … drink milk.", options: ["don't", "doesn't"], answer: 1, row: true },
          { type: "mc", q: "… you and your friends go to the same club?", options: ["Do", "Does"], answer: 0, row: true },
          { type: "mc", q: "He … watch TV in the morning.", options: ["don't", "doesn't"], answer: 1, row: true }
        ]
      }
    ]
  }
};

window.WRITING = [
  {
    id: "friend",
    title: "Task 1 – My best friend",
    prompt: "Write at least five sentences about your best friend.",
    questions: [
      "Where does he / she live?",
      "What does he / she like to eat?",
      "What does he / she do after school?",
      "What are his / her hobbies?",
      "What do you two do together?"
    ],
    sample: "My best friend is Maya. She lives in a small house near my school. She loves pizza, but she doesn't like salad. After school, she does her homework and then she plays the guitar. Her hobbies are music and drawing. On Fridays, we usually go to the park together."
  },
  {
    id: "team",
    title: "Task 2 – A team I know",
    prompt: "Write at least five sentences about a team or a club (for example a sports team, a class or a youth group).",
    questions: [
      "What is the name of the team or club?",
      "How many people are there in it?",
      "When does it meet?",
      "What does the team do together?",
      "Why do you like it (or why is it special)?"
    ],
    sample: "I know a soccer team called the Eagles. It has fifteen players. The team meets on Mondays and Thursdays at five o'clock. The players practice together and they play a game every Saturday. I like it because everyone helps the other players."
  }
];

window.WORDS = [
  ["according to", "לפי, בהתאם ל"], ["across", "מעבר ל, לרוחב"], ["activity", "פעילות"], ["amazing", "מדהים"],
  ["any", "כלשהו"], ["bowl", "קערה"], ["bridge", "גשר"], ["careful", "זהיר"], ["certain", "בטוח, מסוים"],
  ["choice", "ברירה, בחירה"], ["climb", "לטפס"], ["club", "מועדון"], ["continue", "להמשיך"], ["danger", "סכנה"],
  ["dangerous", "מסוכן"], ["depend on", "להיות תלוי ב..., לסמוך על"], ["feed", "להאכיל"], ["fill in", "למלא"],
  ["fix", "לתקן"], ["follow", "לבוא אחרי, לעקוב"], ["foreign", "זר (שפה זרה, ארץ זרה)"], ["form", "צורה; ליצור"],
  ["guide", "להדריך; מדריך"], ["imagine", "לדמיין"], ["interested (in)", "מעוניין (ב...)"], ["job", "עבודה"],
  ["join", "להצטרף"], ["journey", "מסע"], ["lemon", "לימון"], ["list", "רשימה; לערוך רשימה"],
  ["main", "ראשי, עיקרי"], ["meal", "ארוחה"], ["mountain", "הר"], ["nation", "אומה"], ["next to", "ליד"],
  ["office", "משרד"], ["open", "לפתוח"], ["possible", "אפשרי"], ["prefer", "להעדיף"], ["realize", "להבין"],
  ["receive", "לקבל"], ["salt", "מלח"], ["serve", "לשרת"], ["team", "צוות, קבוצה"], ["theater", "תיאטרון, קולנוע"],
  ["unusual", "בלתי רגיל"], ["usual", "רגיל"], ["variety", "מגוון, מבחר"], ["village", "כפר"], ["warm", "חמים"],
  ["wide", "רחב"], ["Would you like to...?", "היית רוצה...? / האם אתה מעוניין ב...?"], ["writing", "כתיבה"]
];
