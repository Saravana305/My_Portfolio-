/* ==========================================================================
   Saravana Kumar S — Portfolio data
   --------------------------------------------------------------------------
   Everything about the six selected clients lives here. Edit copy, links,
   slide titles, thumbnails and insight lifts in this single file.

   Insights model
   --------------
   `views` and `clicks` are optional percentage lifts reported in the
   portfolio deck (for example, views: 287 means +287% video views). Clients
   with `metrics` get the indexed Before/After chart (Before = 100,
   After = 100 + lift); clients without `metrics` omit the chart entirely.
   Bert & Tom India and Robros Industries intentionally carry no metrics.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Allu Cinemas — 13 original Instagram posts supplied by Saravana
     Each slide keeps the post's own title (its opening caption line) and the
     full original caption. Thumbnails are the posts' own Instagram covers,
     saved locally in assets/images/work/ (see README for provenance).
     ------------------------------------------------------------------------ */
  var alluPosts = [
    {
      code: "DYzPL7fpm_x",
      title: "Love. Desire. Darkness. All on one screen.",
      caption: "Love. Desire. Darkness. All on one screen. 🌹🖤\n\n#Obsession at Dolby Cinema - @allu.cinemas from May 29 🧡\n\n🎟️ Book exclusively on @bookmyshowin\n\n#AlluCinemas #DolbyAtmos #HyderabadCinema"
    },
    {
      code: "DY1zw44OiAi",
      title: "Raw power. Pure mass. Zero compromises.",
      caption: "Raw power. Pure mass. Zero compromises. 🔥⚡\n\n#Peddi at India’s Largest Dolby Cinema - @allu.cinemas 🧡\n\n🎟️ Book exclusively on @bookmyshowin\n\n#AlluCinemas #DolbyAtmos #PeddiAtAllu"
    },
    {
      code: "DY7JGNOJJdE",
      title: "Some classics deserve to be relived. Experience the extraordinary",
      caption: "Some classics deserve to be relived. Experience the extraordinary 🔥⚡\n\n#1Nenokkadine re-releasing this Sunday 10 AM — @allu.cinemas 🧡\n\n🎟️ Book exclusively on @bookmyshow\n\n#AlluCinemas #DolbyAtmos #HyderabadCinema"
    },
    {
      code: "DZCwHSHtMJV",
      title: "The reviews say it all.",
      caption: "The reviews say it all. ⭐🔥\n\nReal movie lovers. Real experiences. Real excitement.\n\nSee why audiences keep choosing Allu Cinemas for every blockbuster moment. 🎬🧡\n\n#AlluCinemas #MovieReviews #MovieExperience #CinemaLovers #DolbyAtmos MovieNight BigScreenMagic HyderabadCinema BlockbusterExperience BookMyShow"
    },
    {
      code: "DZH2hM_Jxuc",
      title: "Seats are filling fast. I’ve already booked mine for #Peddi.",
      caption: "Seats are filling fast. I’ve already booked mine for #Peddi. 🔥\n\nDon’t miss out, Experience the extraordinary #peddi in dolby cinema.\n\n🎟️ Book now exclusively on @bookmyshowin 🧡\n\n#AlluCinemas #Dolbycinema hyderabadcinemas"
    },
    {
      code: "DZKiBVZpCGj",
      title: "Some truths refuse to stay hidden.",
      caption: "Some truths refuse to stay hidden. 👁️🔥\n\n#Disclosure arrives at India’s Largest Dolby Cinema — @allu.cinemas soon 🧡\n\n🎟️ Book exclusively on @bookmyshowin\n\n@dolbyindiaofficial\n\n#Disclosure #AlluCinemas #DolbyHyd #HyderabadCinema"
    },
    {
      code: "DZPmO0xpFO-",
      title: "The truth is coming.",
      caption: "The truth is coming. 👁️\n\nExperience #DisclosureDay at @allu.cinemas ✨🎬\nPremiere bookings are now open.\n\nBook your tickets exclusively on @bookmyshowin 🎟️\n\n#ExperienceTheExtraordinary\n#AlluCinemas\n#DisclosureDay"
    },
    {
      code: "DZUs5EwpC79",
      title: "The toys are back.",
      caption: "The toys are back. 🧸✨\n\nExperience #ToyStory5 at @allu.cinemas 🎬\n\nBook your tickets exclusively on @bookmyshowin 🎟️\nComing Soon!\n\n#ExperienceTheExtraordinary\n#AlluCinemas\n#ToyStory5\n#Pixar"
    },
    {
      code: "DZcdVMrpyVa",
      title: "One wrong turn is all it takes.",
      caption: "One wrong turn is all it takes. ⚠️\n\n#Backrooms premieres today at @allu.cinemas 👀🎬\n\nBook your tickets exclusively on @bookmyshowin 🎟️\n\n#ExperienceTheExtraordinary\n#AlluCinemas\n#Backrooms"
    },
    {
      code: "DZc25MUJc5g",
      title: "A journey of love, memories, and life returns to the big screen.",
      caption: "A journey of love, memories, and life returns to the big screen. ❤️\n\nExperience #SuryaSonOfKrishnan at @allu.cinemas ✨🎬\n\nBook your tickets exclusively on @bookmyshowin 🎟️\n\n#ExperienceTheExtraordinary\n#AlluCinemas\n#SuryaSonOfKrishnan"
    },
    {
      code: "DZhlXd1Juar",
      title: "At 94, Singeetham Srinivasa Rao garu is still doing what he loves most — telling stories.",
      caption: "At 94, Singeetham Srinivasa Rao garu is still doing what he loves most — telling stories.\n\nAnd this time, it’s a story unlike any other.\n\nWitness the imagination, music, and magic of #SingGeetham on the biggest stage it deserves.\n\n🎟️ Book your tickets now on @bookmyshowin \n\n📍Now showing @allu.cinemas \n\n#AlluCinemas #ExperienceTheExtraordinary"
    },
    {
      code: "DZkQVn_JuUH",
      title: "Some promises are meant to be kept.",
      caption: "Some promises are meant to be kept.\nSome returns are worth the wait.❤️\n\nThe wait is over. #MainWapasAaunga is now playing at Allu Cinemas.\n\n🎟️ Book your tickets now on @bookmyshowin \n\n#AlluCinemas #ExperienceTheExtraordinary"
    },
    {
      code: "DZpWwgHCbmr",
      title: "Experience #SpiderManBrandNewDay at India’s Largest Dolby Cinema.",
      caption: "Experience #SpiderManBrandNewDay at India’s Largest Dolby Cinema.\n\n📅 July 30, 2026\n📍 @allu.cinemas \n🎟️ Tickets on @bookmyshowin \n\n#ExperienceTheExtraordinary 🕷️"
    }
  ];
  var alluSlides = alluPosts.map(function (post, i) {
    return {
      url: 'https://www.instagram.com/p/' + post.code + '/' + (i === alluPosts.length - 1 ? '?img_index=2' : ''),
      title: post.title,
      caption: post.caption,
      thumb: 'assets/images/work/allu-' + pad2(i + 1) + '.webp',
      kind: 'POST'
    };
  });

  /* ------------------------------------------------------------------------
     Lil & Raks Pallikkoodam — 44 unique Instagram reels (duplicate removed)
     Each slide keeps the post's own title (its opening caption line) and the
     full original caption. Thumbnails are the posts' own Instagram covers,
     saved locally in assets/images/work/ (see README for provenance).
     Six reels were published without a caption (reels 9, 13, 19, 20, 21
     and 44 in the list below); they show as "Untitled reel" rather than
     inventing a title.
     ------------------------------------------------------------------------ */
  var raksPosts = [
    {
      code: "DAVwFBSyPYC",
      title: "Every kick, every pass is a lesson in perseverance and teamwork.",
      caption: "At Pallikkoodam International School, every kick, every pass is a lesson in perseverance and teamwork. 🥅 ⚽ 🏃🏽‍♂️ 🏃🏽‍♀️... #FootballTraining #YouthFootball #FootballSkills #FootballLife #SoccerPractice #CoachLife #FootballDevelopment #FootballPassion #TeamSpirit #FootballCommunity #FootballCoach #FootballDrills #GrassrootsFootball #FootballEducation #FootballLeadership# #cambridgeschoolscoimbatore# #sportsschoolcoimbatore# #pallikkoodamcoimbatore# #raksfc#"
    },
    {
      code: "DAdhUcBsNlV",
      title: "Our programmes are purposefully curated by our Reggio Facilitators",
      caption: "Our programmes are purposefully curated by our Reggio Facilitators focusing on the development milestones of our Jr Explorers .. Age appropriate activities for the fine and gross motor with a lil bit of fun and excitement and not to miss the cleaning time at the end taking care of their life skills milestones ., Come visit us to know more about Reggio philosophy alongside the developmental demands of young ones and their importance .. #earlyears# #cbrudgeearlyyears# #reggiophilosophy#"
    },
    {
      code: "DA-i5FqIegZ",
      title: "International Teacher’s Day: A Message from Pallikkoodam educators",
      caption: "*International Teacher’s Day: A Message from Pallikkoodam educators*\n\nAt Pallikkoodam, teaching is more than a profession—it’s a journey of growth. Our community’s ethos is built on fostering both professional and personal development, creating a space where every educator can thrive and evolve. Curiosity and hands-on exploration are at the heart of RaK’s, igniting a love for learning in both mentors and learners creating opportunities to innovate, collaborate, and engage in meaningful dialogue that enhances teaching practices.\n\nThe school’s emphasis on experiential and place-based learning ensures that mentors are growing academically and learning how to adapt to real-world challenges alongside their learners. This holistic approach to growth empowers educators to thrive in an ever-changing educational landscape, making Pallikkoodam a place where both teaching and learning are transformative. This transformative journey has helped us grow into compassionate, forward-thinking educators, embracing the spirit of collaboration and open communication as we guide the next generation.\n\nWishing everyone a joyful International Educators’ Day from the Raks Community .."
    },
    {
      code: "DBJq8qXIAwL",
      title: "Celebrating New Beginnings at RaK’s",
      caption: "Celebrating New Beginnings at RaK’s \n\nThrough the sacred tradition of *Vidyarambham*, toddlers were formally introduced to writing and the syllabary as they inscribed the aksharam  on a plate of paddy and rice, beautifully blending culture and education. The little ones are all set to join us in Term II, marking a new chapter in their learning journey. \n\nSome learners were joyfully accompanied by their grandparents, adding to the warmth of the occasion. \n\nWelcome to Pallikkoodam where we nurture a deep-rooted commitment to values that celebrate culture, tradition, curiosity, respect, and a love for learning in a joyful environment."
    },
    {
      code: "DBNLIeEI9ah",
      title: "Meet our three year old Explorers exploring in the light table",
      caption: "Meet our three year old Explorers exploring in the light table .."
    },
    {
      code: "DBQCYSLo0SG",
      title: "A weekly assembly of our Grade 1/2/3 hosted by a section of the Grade 1 learners",
      caption: "A weekly assembly of our Grade 1/2/3 hosted by a section of the Grade 1 learners ."
    },
    {
      code: "DBYD3TGIAeo",
      title: "A Bake Off that turns Chemistry into flavourful fun!",
      caption: "A Bake Off that turns Chemistry into flavourful fun!\n\nAt RaK's, we believe learning goes beyond textbooks, right into the heart of hands-on experiences. \n\nOur AS Level Chemistry learners explored the world of taste through an invigorating \"Bake Off\" challenge. Studying carbonyl compounds took on a whole new flavour as learners modified cake recipes to maximise these chemical compounds, making learning not just meaningful but delicious too!\n\nCollaborating, baking, and presenting their “carbonyl cakes,” they made science come alive for mentors and peers, proving that the taste of food is intricately tied to the chemical structures they’ve been studying. \n\nBy turning abstract concepts into tangible, tasty experiences, our learners became science-literate in the most delightful way.\n\nAt RaK's Pallikkoodam, we champion *active learning*, sparking curiosity *beyond the classroom*, one bite at a time enabling our leaners to “thrive with purpose.”"
    },
    {
      code: "DBip7Y6MLE0",
      title: "Why 'Thrive with Purpose' Outweighs 'Purpose' in Holistic Education",
      caption: "Why 'Thrive with Purpose'\nOutweighs 'Purpose' in Holistic Education\nIn the realm of education and personal development, the\nterms 'purpose' and 'sense of purpose' are often used\ninterchangeably. However, at our Raks Community\nimmaterial of the School or the Sports community , we do\nnot notice a crucial distinction between the two, especially\nwhen considering holistic health.\nPurpose refers to the goals or objectives one aims to\nachieve. It's the 'what' of our actions. In contrast, the 'sense\nof purpose' is deeper - it's about the connection,\nengagement, and joy we find in the journey towards these\ngoals. This subtle yet profound difference is what makes\nsense of purpose more vital than the purpose itself in\nholistic health. Our Rakster's \"thrive with purpose.\" On and\noff the courts , here you see their purpose of achieving their\ndreams ."
    },
    {
      code: "DBnE2xlIcsy",
      title: "Untitled reel",
      caption: ""
    },
    {
      code: "DBs56_jIcGg",
      title: "RaK's MUN - Yuvabharathi Post",
      caption: "RaK's MUN - Yuvabharathi Post\n\nWe are proud to announce that RaK'sters have once again achieved remarkable success at the YBMUN Chapter IV, securing victory for the fourth consecutive time at Yuvabharathi School, Coimbatore, held on 19-20 October 2024. Engaging in vital discussions on pressing global issues—ranging from renewable energy transitions to the unique challenges faced by refugee youths—our 28 delegates demonstrated exceptional diplomatic skills, resilience, and critical thinking. \n\n- Best Delegate: UNCOPUOUS- Tarun Jeevan Venkatesh- CA-9A\n- Best First Timer: WHO- Vinay - CB-7A\n- Honorable Mention: WHO- Micah Sandeep \n- High Commendation: DISEC- Navya Vikashini- CA-9A and UNODC- Aathmika Sureshkumar - CA-9A\n- Verbal Mention: WHO- Kavinila- CA-7A, UNEP- Arya Sanjey Kumaraguru- CA-9A, UNHCR- Pranav Aditya- CA-7A.\n\nOpportunities like Model United Nations (MUN) enrich learners' experiences by cultivating essential collaboration skills, boosting their confidence in public speaking, and providing a profound understanding of international relations. These experiences empower students to become informed global citizens, equipping them with the knowledge and skills needed to tackle complex global issues. Through MUN, they are not only inspired to engage with the world around them but are also nurtured into the visionary leaders of tomorrow."
    },
    {
      code: "DBxOnChI_Of",
      title: "Rhythms of Tradition and Culture: A Diwali Celebration at Pallikkoodam!",
      caption: "Rhythms of Tradition and Culture: A Diwali Celebration at Pallikkoodam!\n\nDiwali at Pallikkoodam was a heartwarming celebration for our little Jr. Explorers, Explorers, Jr. Creators, and Creators!\n\nDressed in beautiful traditional attire, our young learners embraced the spirit of Diwali, filling the day with joy and festive cheer. Jr. Explorers and Explorers showed off their creativity with vibrant Rangolis, using colourful buttons and beads to design Diwali favourites—firecrackers, rockets, and diyas.\n\nThe Explorers crafted dazzling paper lanterns as their special takeaway, decorating them with block prints in their favourite colours and adding a sparkle of golden and silver glitter. They cut unique designs into their lanterns! Meanwhile, the Jr. Creators made their own playful paper rockets, beaming with pride. Our Creators added their unique touch by designing beautiful diyas in their art books, capturing the glow of Diwali with their colourful creations.\n\nA spectacular fireworks display lit up the sky, filling the air with excitement and wonder. Holding their lanterns, rockets, and art, they exchanged warm Diwali wishes with friends and mentors, making this festival of lights truly unforgettable at Pallikkoodam. In these shared experiences, our young learners discovered the beauty of culture and the warmth of community, embodying the rhythms of tradition and the bright routines that light up life at RaK's."
    },
    {
      code: "DB9DBbGIHMv",
      title: "EDUCATION SHOULD BE A PREPARATION FOR THE WHOLE LIFE",
      caption: "EDUCATION SHOULD BE A PREPARATION FOR THE WHOLE LIFE, INSTEAD OF MERELY TO EARN A LIVELIHOOD. Krishnamurthi .. It is all on the belief of the community to enable this with the younger generation .."
    },
    {
      code: "DCCFH2YINVn",
      title: "Untitled reel",
      caption: ""
    },
    {
      code: "DCJmRp6Mz0b",
      title: "RaK’s RHYTHM- Speaker Series: Navigating the Path to Healthy Eating Habits",
      caption: "RaK’s RHYTHM- Speaker Series: Navigating the Path to Healthy Eating Habits with the PEOPLE of our Parent Community Ms. Nivedha Kaushik .. #pbl# #projectbasedlearning# #handsonandmindskn# #futuristiclearning#"
    },
    {
      code: "DCRCRmfIFcm",
      title: "Raksters WIND the MILL with Raks MADE WIND MILL",
      caption: "Raksters WIND the MILL with Raks MADE WIND MILL.. IGCSE learners of D&T team getting ready for exhibiting their Experiential Learning Outcomes at the SLC-24/25…#rakspallikkoodam##cambridgeschoolcoimbatore# #cambridge# #cambridgeuniversitypress# #projectbasedlearning# #realworldapplications# #cambridgeint#"
    },
    {
      code: "DCTcoOVs_bN",
      title: "SYMMETRY & ARCHITECTURE",
      caption: "“SYMMETRY & ARCHITECTURE.”.. Grade 6 Cambridge Learners linking the  learning of “SYMMETRY” to the new Cambridge Block Design .. Come s anthem present during the SLC presentation .."
    },
    {
      code: "DCUCgEAsF9k",
      title: "Come visit our Chemistry team at the Chemistry Lab",
      caption: "Come visit our Chemistry team at the Chemistry Lab on SLC- Student Led Conference Day to get a fragrance of \nCINNAMALDEHYDE  prepared by our AS level Learners . Get a taste of Experiential Learning while you get a fragrance of \nCINNAMALDEHYDE .. RaK’s MADE.. #pbl# #projectbasedlearning# #handsonandmindaon# #futuristiclearning# #raksmade#"
    },
    {
      code: "DCVaxSlIpNv",
      title: "Bringing Business & Accounting to Life at The Crimson Kitchen!",
      caption: "Bringing Business & Accounting to Life at The Crimson Kitchen! 🌟\n\nAt this year’s Student-Led Conference, our IGCSE and AS Business and Accounting students are taking learning beyond the classroom by running The Crimson Kitchen – our very own student-managed food truck! 🚚🍔🍟\n\nSo come try our delicious snacks and beverages at The Crimson Kitchen between 2 pm and 3:30 pm on 15 November 2024 at the RaK’s Campus"
    },
    {
      code: "DCYWaySMA6E",
      title: "Untitled reel",
      caption: ""
    },
    {
      code: "DCYejpKM8U_",
      title: "Untitled reel",
      caption: ""
    },
    {
      code: "DCYqA0hMBYe",
      title: "Untitled reel",
      caption: ""
    },
    {
      code: "DCnYOd_zjCz",
      title: "This is how we do what we do and how we do it at RaK’s",
      caption: "*And there folks, this is how we do what we do and how we do it at RaK’s*\n\nWe believe in connecting learning to life. Through PBL in acids, bases, and salts, our IGCSE first-year Chemistry learners explore the fascinating journey of salts—their chemical significance, cultural heritage, and role in taste, texture, and trade.\n\n*Why does it matter?*\nSalt is more than just a seasoning. It preserves history, connects cultures, and inspires innovation in gastronomy and beyond.\n\n*How we do it:*\nAt RaK’s, our learners don’t just study chemistry—they experience it in the most creative and delicious ways! From crafting the Purple Potion, a refreshing blend of flavours, to reimagining classics like Chilli Drizzle Fries and the bittersweet magic of Choco-Berry Tanghulu, every dish tells a story of innovation. They’ve also created a fusion paneer delight with caramelized pineapple, added a unique twist to the beloved chocolava cake with cheese and salt, and more—all by exploring the science behind taste, texture, and creativity.\n\n*Careers in Focus* :\nThrough these experiences, learners see how their curiosity today can shape their futures tomorrow. From becoming Associate Principal Scientists to pioneering as Flavourist Innovators, they explore how chemistry can transform industries—and lives.\n\nAt RaK’s, every lesson is an adventure, every experiment a spark of discovery, and every learner a creator of tomorrow’s world. #projectbasedlearning #problembasedlearning  #cambridgeschoolscoimbatore #coimbatoreinternationalschools #21stcenturyschools"
    },
    {
      code: "DCq_yF3MYwg",
      title: "Play, Learn, and Connect: A Peek into Our Traditional Kitchen",
      caption: "Play, Learn, and Connect: A Peek into Our Traditional Kitchen\n\nAt Lil and RaK’s, pretend cooking in a traditional kitchen is more than play—it’s a hands-on journey of discovery. Set in a vibrant role-play environment, our Jr. Explorers immersed themselves in the roles of chefs, bakers, and barbecue enthusiasts alongside a traditional kitchen setup.\n\nIn this imaginative space, they ground, mixed, stirred, and grilled while exploring how community helpers like cooks and bakers form an integral part of their lives. This escapade helped them develop fine and gross motor skills, practise teamwork, and enhance communication.\n\nAs they blended tradition with creativity, children connected the dots between culture and real-world experiences, fostering collaborative problem-solving and a sense of belonging. It’s not just about cooking; it’s about crafting life skills—one pretend recipe at a time.\n\nBecause at RaK’s, every activity is a chance to nurture skills that shape tomorrow."
    },
    {
      code: "DCtak7DzglY",
      title: "Learning with Intent—The RaK’s Way, for a Brighter Tomorrow",
      caption: "Learning with Intent—The RaK’s Way, for a Brighter Tomorrow\n\nAt RaK’s Pallikkoodam, learning is an adventure that goes beyond theory. It’s about sparking curiosity, inspiring discovery, and fostering meaningful connections with the world.\n\nIn a recent exploration of projectile motion, our learners turned a simple experiment with hanging tennis balls into a journey of understanding. They visualised parabolic trajectories, identified the highest and lowest points, and uncovered the beautiful interplay of velocity, angles, and gravity—all while seamlessly blending Physics and Maths.\n\nBut this was more than just an experiment. By linking these principles to real-life scenarios like the daring leap of a biker or the graceful arc of a fountain’s spray, they brought science to life, moving beyond formulas to truly feel the wonder of learning in action.\n\nThis is the RaK’s way—immersive, hands-on, and driven by purpose. Learning isn’t just about knowing; it’s about doing, thinking, and becoming. It’s about empowering young minds today to shape a brighter tomorrow. . #cambridgeschoolcoimbatore# #bestschoolsincoimbatore# #pbl #projectbasedlearning #learningoutsidethebox #realworldapplications -#cambridgeinternationalexamination"
    },
    {
      code: "DC0fgqdqlFv",
      title: "Through access to Role & dramatic play materials",
      caption: "Through access to Role & dramatic play materials, children dramatize situations, pretend to be someone or something different from themselves, and take on risky roles in a safe environment. This type of play increases vocabulary and builds on literacy and numeracy concepts in meaningful contexts. They can see the world from a different perspective, develop confidence and social skills, empathy, problem solving skills. They learn how to self-regulate their emotions, and how to recognize the feelings of others. In the dramatic play area, educators act as play-partners, scaffolding the children’s learning to a new level. Observing children immersed in role playing provides educators with a glimpse of the child’s understanding of their world. As the quotes of the founder of Reggio Emilia states \n“Our task, regarding creativity, is to help children climb their own mountains, as high as possible. No one can do more.” – Loris Malaguzzi"
    },
    {
      code: "DC37wgKT9pf",
      title: "RaK's Baby League - Editon 2.0",
      caption: "A Raks Community Initiative .. RaK's Baby League - Editon 2.0 - This is who we are, what we do, and why we do it.\n\nAt RaK’s, every action, every initiative, and every moment is driven by a singular purpose—to inspire, nurture, and empower. We believe in creating a space where learners don’t just excel academically but thrive as compassionate, confident, and innovative individuals.\n\nOur why is rooted in our unwavering commitment to shaping a generation that leads with curiosity and character. Our how? Through a blend of innovation, collaboration, and a deep respect for individuality.\n\nEvery programme, every endeavour at RaK’s, is a step towards building a community where learners, mentors, and parents unite with pride, purpose, and shared aspirations. Together, we are creating a rhythm that resonates lessons much deeper than ones learnt in the confines of a classroom.\n\nAt RaK's, football is more than a sport—it’s for life lessons: resilience, teamwork, and leadership. And this league? It’s where skills meet heart.\n\nParents, you’re the real MVPs. Your energy, support, and team ownership make this league more than a game—it’s a community-driven celebration of growth and togetherness.\n\nLet’s make this season unforgettable, filled with passion, cheers, and goals that unite us all. The stage is set, and our little champions are ready to shine.\n\nBaby League 2.0 is RaK’s pride, our purpose, and promise."
    },
    {
      code: "DC-o8AuqKGn",
      title: "Reading time with our Creators (UKG)",
      caption: "Reading time with our Creators (UKG).. RaK's Rocket Readers in Action!\n\nAt Pallikkoodam, our Creators are joyfully embarking on an exciting reading journey, taking off with curiosity and determination. With every turn of the page, they confidently dive into short word family stories, relishing the discovery of new words and building essential reading skills.\n\nThese young learners, now proudly calling themselves \"Rocket Readers,\" are launching into a world of imagination and knowledge, nurtured by the RaK’s Way. Through practices that inspire confidence, enthusiasm, and curiosity, we cultivate a lifelong love for learning—starting from the earliest stages.\n\nHere, every story is a step towards outcomes that shape bright futures!"
    },
    {
      code: "DDGIyvqzedC",
      title: "Snip, Style, and Sparkle: The RaK’s Way!",
      caption: "Snip, Style, and Sparkle: The RaK’s Way!\n\nOur Junior Explorers stepped into the shoes of barbers this week, turning their playful salon setup into a world of creativity and discovery. With aprons tied and pretend scissors in hand, they snipped, styled, and giggled their way through an enchanting journey of role play.\n\nBut it wasn’t just fun—every snip honed their fine motor skills, every style taught them teamwork, and every moment reinforced the importance of hygiene and precision. This hands-on, minds-on exploration brought learning to life, the RaK’s way.\n\nReady for a makeover? Book a consultation with the newest salon in town—our Junior Explorers are here to work their magic!\n\nThat’s HOW WE DO WHAT WE DO at Pallikkoodam—turning imagination into inspiration, one playful moment at a time."
    },
    {
      code: "DDTOqBrKhms",
      title: "Grade 1 learning of teeth by experiencing the usage",
      caption: "Grade 1 learning of teeth by experiencing the usage , formation and ending it with an expert talk by a parent community member ."
    },
    {
      code: "DDhRadQShWs",
      title: "RaK’s Year-End Program (YEP)",
      caption: "RaK’s Year-End Program (YEP) is where creativity, teamwork, and pure magic come to life! It’s not just about the performances—it’s the journey of growth, laughter, and hard work that our students take together. Over the past few weeks, they’ve immersed themselves in music, dance, and theater, building confidence and fine-tuning their talents. Every learner plays a part in making the stage come alive, with guidance from talented professionals and support from the whole school community. YEP isn’t just a show—it’s a celebration of RaK’s spirit: creativity, resilience, and belonging. It’s a heartwarming reminder of how far our learners have come and the magic that happens when we come together."
    },
    {
      code: "DDqi9vFyj1I",
      title: "RaK’s MADE Props for the RESPLENDENCE 2024/25",
      caption: "RaK’s MADE Props for the RESPLENDENCE  2024/25.."
    },
    {
      code: "DD_Kj05SVfg",
      title: "Discover how artificial light transforms plant growth!",
      caption: "“Discover how artificial light transforms plant growth! 🌱✨ Our SLC  presentation where learners explore innovation in sustainable farming . 🌿 Let’s grow together! \n#SLC2024” #StudentLedConference #PlantGrowth #ArtificialLight #SustainableLiving #FutureFarming #UrbanGardening #Innovation #STEMProjects #EcoTech #GrowWithUs #rakspallikkoodam #pallikkoodamcoimbatore #rakspallikkoodamcoimbatore #rakspallikkoodamcbe #rakspallikkoodamcovai #rakspallikkoodamkovai #raks"
    },
    {
      code: "DEFARZgyokU",
      title: "Exploring Transparency and Translucency",
      caption: "How we do what we do ! Exploring Transparency and Translucency: A  Project reflecting on material choices for making a sun glass .. \n\nIn this engaging project, learners embarked on a creative journey to craft their own sunglasses using layers of translucent sheets. This hands-on activity aimed to illustrate the fundamental concepts of transparency and translucency, fostering a deeper understanding of light and its interactions with various materials.\n\nProcedure:\nLearners began by designing their sunglasses, considering factors such as shape, size, and the number of translucent layers .\nThey cut-out layers and attached to the sunglasses frames using glue and tape. Learners experimented with different layering combinations to observe variations in light transmission.\nTesting and Observation: With their sunglasses complete, learners tested them by looking through the layered translucent sheets. They observed how the light passing through changed with each additional layer.\n\nReflection and Discussion:\nLearners discussed how transparency allows light to pass through clearly, whereas translucency scatters light, reducing clarity.\nThe experiment demonstrated how adding layers of translucent material gradually reduces light transmission, illustrating the cumulative effect of translucency.\n\nReal-World Applications: Learners explored real-world scenarios where transparency and translucency play crucial roles, such as in sunglasses, windows etc.. \n#SLC2024 #DIYFUN #StudentLedConference #CreativeClassroom #HandmadeStyle #EcoFriendlyCrafts #FunWithColors #UniqueDesigns #DIYInspiration #rakspallikkoodam #pallikkoodamcoimbatore #rakspallikkoodamcoimbatore #rakspallikkoodamcbe #rakspallikkoodamcovai #rakspallikkoodamkovai #raksmade"
    },
    {
      code: "DEZzfapMvNL",
      title: "From Concept to Creation: The Hoverboard Journey",
      caption: "From Concept to Creation: The Hoverboard Journey\n\nThis AS Level project is a stunning display of innovation in motion! Combining cutting-edge technology with creative design, the hoverboard is engineered for a smoother ride, where movement meets innovation. From concept to creation, every detail of the project has been crafted to build the tech behind the glide—breaking barriers along the way.\n\nAt RaK’s, we nurture a spirit of innovation, and this project embodies that philosophy perfectly. The hoverboard isn’t just a ride; it’s a glimpse into the future of movement. With a bold vision and forward-thinking, our talented learner has proven that when creativity and engineering meet, the possibilities are endless! Raks Made from the D&T department .."
    },
    {
      code: "DEynFi9K5QN",
      title: "Pongal Celebrations at RaK's Pallikkoodam",
      caption: "Pongal Celebrations at RaK's Pallikkoodam\n\nOur campus was filled with joy and festive cheer as we came together to celebrate Pongal, a festival that embodies gratitude, harmony, and tradition. \n\n- Learners from **Grades 3-5** marked the day with the Bogi celebration, symbolising a fresh start by bringing bundles of old clothes for the traditional bonfire. \n- **Grades 6-8** displayed incredible creativity and teamwork in the kolam competition, filling our spaces with stunning patterns and colours. \n- **Grades 9-12** showcased their culinary talents in a Pongal cooking contest, blending tradition and teamwork the sweet pongal they prepared. \nNot to miss our K-2 celebrated pot painting and kite flying with their mentors .. \nCelebrating Pongal together has been a wonderful way for our learners to connect with cultural traditions and build lasting memories."
    },
    {
      code: "DFJfY1BqZOJ",
      title: "Understanding Measurements: A Journey of Discovery by learners of CBSE",
      caption: "Understanding Measurements: A Journey of Discovery by learners of CBSE.. \n\nMeasurements shape our daily lives, from baking recipes to calculating distances. The metric system ensures accuracy and safety—did you know a NASA spacecraft crashed due to conflicting measurement systems? Non-standard units, like footspan, show why consistency matters. Imagine two carpenters with different foot sizes trying to measure a cot! \n\nHands-On Learning: Making Measurement Tools\n- Learners designed their own DIY Measurement Toolkit using recyclable materials like ribbons and cups.\n- Tools included rulers, protractors, and measuring cups—practical and precise.\n- A user manual explained their tools, showcasing creativity and technical understanding.\n\nWhy This Matters\nProjects like this teach accuracy, problem-solving, and the real-life value of standard measurements.\nPeer feedback added depth, fostering collaboration and new perspectives.\n\nThis is learning the RaK’s way! This is HOW WE DO WHAT WE DO at RaK’s and WHY IT MATTERS!"
    },
    {
      code: "DFaNvv_yPtW",
      title: "PBL - Project Based Learning by the Expert himself",
      caption: "PBL - Project Based Learning by the Expert himself .."
    },
    {
      code: "DFe8BsERIHR",
      title: "Our Parent Community League throwball matches",
      caption: "At RaK’s Pallikkoodam, we believe that a strong school community creates a thriving learning environment. Our Parent Community League throwball matches, with 5 teams from Li’l and 4 from RaK’s, are more than just a game—they are a platform for collaboration, engagement, and shared experiences. By bringing parents together, we strengthen stakeholder relationships, fostering a culture where learning is a collective journey. Join us as we celebrate this spirit of togetherness, culminating in the final match on February 1!"
    },
    {
      code: "DFmYGgESPls",
      title: "Financial Literacy: Shopping, spending, and smart choices",
      caption: "Financial Literacy .. Shopping, spending, and smart choices—the RaK’s way! \n\nWhat better way to learn about money than by using it? Our Grade 1 explorers took a trip to Pazhamudhir Plus, turning a simple shopping visit into a hands-on lesson in financial literacy. They checked MRP labels, understood that every country has its own currency, and even learned why some old notes are no longer in use (thanks to demonetisation!).\n\nAt RaK’s, we believe real learning happens when little hands and curious minds come together. Counting coins, making choices, and connecting the dots between the classroom and the real world—because the best lessons aren’t just taught, they’re experienced! This WHAT we do and HOW we do it at RaK’s and this is WHY IT MATTERS!"
    },
    {
      code: "DF1y9hyqV-m",
      title: "RAKATHON: When the Raks Community comes together",
      caption: "RAKATHON - When the Raks Community comes together … WE CELEBRATE , WE COMPETE and WE CONQUER.."
    },
    {
      code: "DF-GP2jzgXa",
      title: "Art with loose parts play",
      caption: "Art with loose parts play open up opportunities of learning and play experiences for little learners. What is really art? Many people have different ideas about what constitutes art, but most probably envision a process that is a means to an end–hopefully a masterpiece! Art with young children is often divided into two categories: “projects” and “process art.” There are benefits to both. Projects encourage following directions, spacial awareness, fine motor development, problem solving skills and more. Process art encourages many of these skills while fostering independence and creativity. One of the first things I noticed when children were introduced to loose parts was how artistic they seemed at play! Children have a keen eye for aesthetics. Given the time, space and opportunity to explore loose parts, they naturally lean toward intentional and meaningful creations. I am so excited to be back today to introduce some ideas on encouraging art with loose parts. This piece of capture is a true testimony to children’s decision making skill , communication , collaboration , empathy building , sensory and fine motor\nSkills with loads of creativity and critical thinking .."
    },
    {
      code: "DGDN3MPsAmg",
      title: "Reggio Inspired Early Year Centre",
      caption: "In the early childhood centre  here at Lil Pallikkoodam a Reggio Inspired Early Year Centre these understandings of the power of art guide our daily practices. Walk into any of our spaces especially our ATLIER and you’re bound to step into a space that inspires curiosity, wonder and awe; a space that touches the senses in every which way and tempts you to feel, explore and express your ideas through mediums like music, painting, collage, dance or as founder of the Reggio Emilia philosophy, Loris Malaguguzzi, called them, the hundred languages. \nObserve what happens throughout the day in one of these spaces and you’re sure to witness our Reggio kids  leading the charge in their own open-ended creations. Rather than leading children through  product-oriented art activities, teachers offer students mediums like colored pencils, tape and glue, watercolor paints , twigs, textures , pebbles , food colour and brush, clay or collage artifacts, allowing them to experience the process of creating art."
    },
    {
      code: "DGFI6v6qewR",
      title: "Geometry Gamified: Translation Treasure Hunt",
      caption: "Geometry Gamified: Translation Treasure Hunt \n\nAt RaK’s Pallikkoodam, learning is an adventure. Our CA 7 learners dived into a dynamic, hands-on session exploring translation on a coordinate grid through an engaging treasure hunt. With dice rolls determining their moves, they navigated the plane, translating shapes, earning points, and strategising their way to victory—all while mastering a core mathematical concept. \n\nThis is the power of Project-Based Learning (PBL). Our learners spend 70% of their time immersed in real-world, meaningful projects that drive deep understanding, critical thinking, and collaboration. Learning extends beyond theory, as they demonstrate their knowledge to an authentic audience, honing essential skills for the future. \n\nAt RaK’s, we don’t just teach concepts—we build confident, curious problem-solvers, prepared to thrive in an ever-evolving world."
    },
    {
      code: "DHVfDdqMJ24",
      title: "Untitled reel",
      caption: ""
    }
  ];
  var raksSlides = raksPosts.map(function (post, i) {
    return {
      url: 'https://www.instagram.com/reel/' + post.code + '/',
      title: post.title,
      caption: post.caption,
      thumb: 'assets/images/work/raks-' + pad2(i + 1) + '.webp',
      kind: 'REEL'
    };
  });

  function pad2(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  /* ------------------------------------------------------------------------
     Project-file slides for clients whose work lives in Drive / websites
     ------------------------------------------------------------------------ */
  var drive = {
    allu: 'https://drive.google.com/drive/folders/1Gn_Oe_BbBxoPO178rOFbA_-8Q9BSz0R-?usp=drive_link',
    brewcity: 'https://drive.google.com/drive/folders/1YQuY2Tf4D0Qp2yOxmiJxXL-qMpc1tpIL?usp=drive_link',
    robros: 'https://drive.google.com/drive/folders/1nqcLCdDk0Gmh1yqyTqRDAHtd08Pi3tXp?usp=drive_link'
  };
  var site = {
    bert: 'https://www.bertandtom.com',
    brewcity: 'https://www.brewcitydistribution.com/'
  };
  var brewPortfolio = {
    illinois: 'https://drive.google.com/file/d/1hf7V_mYMMawvAL_6_mgwspuM6Jd9U80X/view?usp=drive_link',
    wisconsin: 'https://drive.google.com/file/d/1KFSi7h8B9bzKxtAPLp9YvBoVi4aeoeF7/view?usp=drive_link'
  };
  var zampinCatalog = 'https://drive.google.com/file/d/1FQiw9GwR-qtThNwZsQI0KBfLSB_ivbeU/view?usp=drive_link';
  function driveFile(id) {
    return 'https://drive.google.com/file/d/' + id + '/view?usp=drive_link';
  }

  /* ------------------------------------------------------------------------
     Brew City Distribution — 17 Instagram posts + 50 Drive posters
     ------------------------------------------------------------------------ */
  var brewPosts = [
    ["DJSj-iAu8gf", "5 May 2025"],
    ["DLrek2YSNwQ", "4 Jul 2025"],
    ["DMcqf82RcWY", "23 Jul 2025"],
    ["DNAz_M2SexX", "6 Aug 2025"],
    ["DNINOjFuZSe", "9 Aug 2025"],
    ["DNg10xPuOxp", "18 Aug 2025"],
    ["DN5hgVukQSI", "28 Aug 2025"],
    ["DOHSvq6kZFr", "2 Sep 2025"],
    ["DOoX1mWkYE3", "15 Sep 2025"],
    ["DPe1NnAEWtU", "6 Oct 2025"],
    ["DRKrvH_ERyJ", "17 Nov 2025"],
    ["DRSV2OFEcVm", "20 Nov 2025"],
    ["DRkpMDKEQHc", "27 Nov 2025"],
    ["DSpuoU0kZKP", "24 Dec 2025"],
    ["DU1FvwQEYcZ", "16 Feb 2026"],
    ["DU3_joKkQpg", "17 Feb 2026"],
    ["DWhozXykv0t", "30 Mar 2026"]
  ];
  var brewPostSlides = brewPosts.map(function (item, i) {
    return {
      url: 'https://www.instagram.com/p/' + item[0] + '/',
      title: 'Instagram post · ' + item[1],
      thumb: 'assets/images/work/brewpost-' + pad2(i + 1) + '.webp',
      kind: 'POST'
    };
  });
  var brewPosters = [
    ["2nd Shift Brewing — Drew Crabbe at Dugout 54", "1yp6FsQVwlbi_N1rPra3fAa3nySq_tt2X"],
    ["2nd Shift Brewing — Barleypop Tap & Shop Launch", "1ONch9Hk4QRjsuMrgFkprtrxCDe4w9wkG"],
    ["2nd Shift Brewing — Brickhouse Craft Burgers & Brews", "1Ltq7zje_NwDkNjzz90Ys_zKUBQz_6Uds"],
    ["2nd Shift Brewing Launch — Busby's Milwaukee", "14P-BfML1OmDfIiLi1IWcRQyrCv_S_u8Y"],
    ["Poster — 4×5 final 2", "1iH7m46P7jR-RmjCWC6sF99WkCVM2Ucfc"],
    ["Poster — 4×5 final", "15k6FX-6pmjvfkFZclFCqbqy0R6YhYMjG"],
    ["Hopewell Brewing — Tank Beer Rutz Puzzle House 1", "186PBwADpvTK7_JftP7lhNJW_fVpVNT4P"],
    ["Hopewell Brewing — Tank Beer Rutz Puzzle House 3", "1DEPpQ1F6Ml2tlMIt1yk9uNzCn_GFgNNa"],
    ["Hopewell Brewing — Tank Beer Rutz Puzzle House", "1fJChli5Ct5s2WcbXSGeFYAAsFK5bhHwn"],
    ["Beer Trail Invitational — 16×9 final 2", "1SZFiq8CesV9wbjkBLaorO2mXfVbZ_fa_"],
    ["Beer Trail Invitational — 16×9 final", "1C28O57hdLg4hSoNTPKm1NN_Fy1NCj82V"],
    ["Sketchbook — Lincoln Square Taproom", "1W74QmqRObXkFBxDSE1eXMdYsdr35N5OJ"],
    ["Sketchbook — Uptown Taproom", "1YUGmMBYQSiZp-uquMg4StOyt2fwRmkO_"],
    ["Sketchbook — Taproom monthly", "19NHngnavsJ7PvWZjoeLpk829UsBWCKhv"],
    ["Brew City — Campaign poster 01", "1vyNNvAiq5eTxVH0lxWq39axJo5HQkz_Q"],
    ["Brew City — Campaign poster 02", "1Rxc8KuJMFii4Z_ybrrYNwLkE9-ULaIg-"],
    ["Brew City — Campaign poster 03", "159ReRAKgGe3xy9nMUNED_1dP1tvR6QPj"],
    ["Barrel + Beam — Monk's Pub", "1WrCQ0CrcSUjvyHCzCnQ_YYhhtW9iGA1w"],
    ["Beer of the Month 2025 v1", "1szEVPZK3FROX9j8ashX0f_dNhCFKSFlL"],
    ["Beer Trail Beer Fest Flyer — 18-8-2025 address", "1Os1MF_AykJN3krkkhtAsFK99ehh5H57_"],
    ["Beer Trail Beer Fest Flyer — 18-8-2025 final 2", "11xQeS8zg8SC6d-ug1KHodoU2oS9TWuoZ"],
    ["Beer Trail Beer Fest Flyer — 18-8-2025 final", "1VctembiKxnmA0sEroaFzUMJQ6SMwfnOV"],
    ["Beer Trail Beer Fest Flyer — with suppliers 1", "145LleFVjaGIV2T7s9E3o-ivJ9scsB2ac"],
    ["Beer Trail Beer Fest Flyer — with suppliers", "1gqP_eXNOfpWmqp7CakbpoCthds6-jHNJ"],
    ["Brands 1", "13GanPyJ12tW9Aa4NlCu1fXFhaZ0a4U_h"],
    ["Brands 2", "1h6IevailSaDfec88akK_Q4V_CRzMjNQO"],
    ["Brands 3", "1fJuuthJTdi2Y5MuER0qHTGBHVyV6iJpt"],
    ["Design 2", "1XghBek272N58r1RXaAJO5H9hWDAUIO3C"],
    ["Drewry's Edelweiss — Leavitt St new 3", "1UjbFpZNketebjcrzXIBYPDbfm1CtksuO"],
    ["Drewry's Edelweiss — Leavitt St", "1ov8eYN-JrY8I0HViil1eCtW2lJAWUNWM"],
    ["Greene's Pour House — Hop Butcher 1", "1dLRWEnjjMhOKQCQgZQS45n0EVzdhtroR"],
    ["Greene's Pour House — Hop Butcher 2", "13KeoIu8-KQisFzLunbYzFLapB5KzUSDG"],
    ["Greene's Pour House — Hop Butcher 3", "18rLolFzHTBlMdZsqsJ1HZIEY8jlgPaB9"],
    ["Greene's Pour House — Hop Butcher 4", "1l2kV-c706COcafW5RnUHNZXAuvjF9OnY"],
    ["Greene's Pour House — Hop Butcher 5", "1h6tHMfvP_7PnSKbkaegVcRba8R2PgO-0"],
    ["Greene's Pour House — Hop Butcher 6", "1T6HmNoem_D-zvOM3geJSZIoN52_fH8hD"],
    ["Havenwoods Map — 500×500", "1ddSXkPQF1JjRy5q0OrxkqdiOtZz6Y2RC"],
    ["Independence Day BrewCity 2", "1nE_uEfdGt1qw_3GR6JrjSS9DCgHrDnE1"],
    ["Independence Day BrewCity", "1gPy5XeDMgqg2bk-pmxa3QoWD3wajrU5p"],
    ["Leave-behind sheet — Asian & Sushi Restaurants", "1m5rFuLy_TJhBACEjMHhk11jlmaJudbQl"],
    ["List 1", "1d2xXlyMcKnjMFJI9vXHhaDJlPiMPm0uu"],
    ["MKE Bento — 1000×1000", "16Ovu4UtgQqhAP4tb8OlyePlJ7_sMCOEW"],
    ["Poster 3 — 1000×1000", "1wX18oxmW0lQR4Fe1Pq9kdexOkqq1EpMI"],
    ["Poster", "1qrf9ZGv-K-2sT0nzzbSUJY6DytHQtzkH"],
    ["Southy Bitch Slap BOM — Flo & Santos", "1JgREeoewY2vaMlXige-kUsAkyklrUiy5"],
    ["Tabletop Card — 95.25×114", "1KXOOjDVFpPZ0-M6CdLb7IXk1yz-UgVCe"],
    ["Tabletop Card — 297×210", "192XFVMluzTCdKv8y9XbOLpK_Mx3NJUus"],
    ["Tickets — simple 1", "1KK8NIHf1Ye5EwJcBFc5khafjtTA_UMHr"],
    ["Tickets", "1cND9AWlU-WSJckrXaxQZyN3AhgI04BUV"],
    ["Trillium Brewing 2", "10idKm5trg1_Oqn_Zl8mYn90y-xrxrVgC"]
  ];
  var brewPosterSlides = brewPosters.map(function (item, i) {
    return {
      url: driveFile(item[1]),
      title: item[0],
      thumb: 'assets/images/work/brew-' + pad2(i + 1) + '.webp',
      kind: 'POSTER'
    };
  });
  var brewSlides = brewPostSlides.concat(brewPosterSlides);

  /* ------------------------------------------------------------------------
     Robros Industries — 24 product & brand visuals (local image set)
     ------------------------------------------------------------------------ */
  var robrosVisuals = [
    ["01.webp", "Bleaching Powder", "PRODUCT"],
    ["02.webp", "Blueron Bluing Powder", "PRODUCT"],
    ["03.webp", "Blueron", "PRODUCT"],
    ["04.webp", "Boyas-27 All Products", "PRODUCT"],
    ["05.webp", "Caustic Soda", "PRODUCT"],
    ["06.webp", "Doctor Phanyal", "PRODUCT"],
    ["07.webp", "FLORIC Products", "PRODUCT"],
    ["08.webp", "Launstar", "PRODUCT"],
    ["09.webp", "Master Sanitary Fluid", "PRODUCT"],
    ["10.webp", "Napthalene Balls Colour", "PRODUCT"],
    ["11.webp", "Napthalene Balls White", "PRODUCT"],
    ["12.webp", "Pestinok Rapid Killer", "PRODUCT"],
    ["13.webp", "Phenolic", "PRODUCT"],
    ["14.webp", "Premier Toilet Cleaner", "PRODUCT"],
    ["15.webp", "Sopal", "PRODUCT"],
    ["16.webp", "Washing Soda", "PRODUCT"],
    ["17.webp", "CLOREX", "PRODUCT"],
    ["18.webp", "Bathroom Cleaner", "PRODUCT"],
    ["19.webp", "Glasser", "PRODUCT"],
    ["20.webp", "Homepage Design", "VISUAL"],
    ["21.webp", "Oil Product — Gemini", "PRODUCT"],
    ["22.webp", "Caustic Soda 500g–1kg", "VISUAL"],
    ["23.webp", "Bleaching Powder Box", "VISUAL"],
    ["24.webp", "ROB-ANT-P01 Front & Back", "VISUAL"]
  ];
  var robrosSlides = robrosVisuals.map(function (item) {
    return {
      url: drive.robros,
      title: item[1],
      thumb: 'assets/images/work/robros-' + item[0],
      kind: item[2]
    };
  });

  /* ------------------------------------------------------------------------
     Zampin Clothing — 50 Drive visuals (lookbook photos + campaign designs)
     ------------------------------------------------------------------------ */
  var zampinFiles = [
    ["Zampin Look 01", "1Xl-LDa9alMJ2R-lsmr8bGPhJqsq52n-U", "LOOK"],
    ["Zampin Look 02", "1DbDpnhYH-H-FqNQboG2YM60j4i80Tblo", "LOOK"],
    ["Zampin Look 03", "1umtFBiZS5IvbESZK7uYIRb0cjpDF8MCq", "LOOK"],
    ["Zampin Look 04", "1hNgNoT1MMl_MCPj15sIpSUlqBLjnAWxQ", "LOOK"],
    ["Zampin Look 05", "1N4Pj12LpO1OELB8g9Nk6j4jyxSFl-RtE", "LOOK"],
    ["Zampin Look 06", "1qtuUUGCA8Kd4c2SJoowDako2jrU5nzqe", "LOOK"],
    ["Zampin Look 07", "15rPL97ihEpL9RPdOtBnDSk04HZi0LoDH", "LOOK"],
    ["Zampin Look 08", "1Fs-eS4KX4X2-qrGctSF0Z_vUiWcJKyO6", "LOOK"],
    ["Zampin Look 09", "12MySoD36ZoH5lLuxQRVZtHsS0cHwg-Rt", "LOOK"],
    ["Zampin Look 10", "1Ybw-u6hxmmVpaNquO7hk6iVN_gj4IpLO", "LOOK"],
    ["Zampin Look 11", "1dH4Vlsx2igYqFTDf4siQ9vD8Y-b6lJ6v", "LOOK"],
    ["Zampin Look 12", "1HYcT-ieu0i2Me_oTe2gh_JemkfZqJqBw", "LOOK"],
    ["Zampin Look 13", "1spOl1wIekfdib1wShWEMk-rXb39MQRd9", "LOOK"],
    ["Zampin Look 14", "1VV_aF0GdVMxcU2Mu6GuxSFuhtLymh-My", "LOOK"],
    ["Zampin Look 15", "1MJn3KqRjTmYdGk3LxxJVxP39Q5VjqPjv", "LOOK"],
    ["Zampin Look 16", "1edgfoeHqPfgAn6Llnh7MM2sEtRnZIXE6", "LOOK"],
    ["Zampin Look 17", "1AphIemhw3CMIvhWqLucaFDn7p54AkuNe", "LOOK"],
    ["Zampin Look 18", "1y_jw-_GeVrLNy7zR4roq_CqhXyZM7TJ_", "LOOK"],
    ["Zampin Look 19", "1Me_RULyF9dDzWDWMIwapAiuJrmmccuAj", "LOOK"],
    ["Zampin Look 20", "1-5lWHSGarBWpXWjI5cMX48DahBNSE2M1", "LOOK"],
    ["Zampin Look 21", "1diVft90m379M5ubyZQJl2L12K4B22TfX", "LOOK"],
    ["Zampin Look 22", "1MoTcw6rLEOwhCfjwgaBqL8Uocp1bY4aa", "LOOK"],
    ["Zampin Look 23", "1zUn_nmoYilSWXjeeiP_wSSiVJP5MMKa8", "LOOK"],
    ["Slides — 17-07-23", "16CcRwlbC2_rZvccCXR38QLgtdojQGAUX", "DECK"],
    ["End of Season Sale", "11a8G0aAEm4vpMP5s5njLEo7KfxOzUeT0", "CAMPAIGN"],
    ["Fashion Sale — red", "1UkyEKOXk0JEm8cy4I1bnG5iz0x1xtdw-", "CAMPAIGN"],
    ["Super Sale — orange", "1eBEjNddIbEAm_8qS9QGUuQVWlpXJ5rEX", "CAMPAIGN"],
    ["Super Sale — pastel", "14mAiojgtnwi_gL-icZQLQURAxyOOU0Zk", "CAMPAIGN"],
    ["Fashion Sale — model feature", "1EC7atbrTh8PfF7eFuB6SUzIr1Uew_gGR", "CAMPAIGN"],
    ["Super Sale — blue", "1W5hJfQ0YYKz3wq108iPLzmO_84FIbL3f", "CAMPAIGN"],
    ["New Collection — yellow", "12g5mnJoasX-fAdJ74Up2FJpgl-oZGU58", "CAMPAIGN"],
    ["Unlock Your Style", "1S0W66te_r3XHCK84584y1ncmqQuz7too", "CAMPAIGN"],
    ["New Collection — green", "1PIQACq6LTtBl03NV5fYUEJdN86IqQ0GR", "CAMPAIGN"],
    ["Live for Fashion", "1HAkJx9NrCDB66F2pSTMUsTskyQC8cV1l", "CAMPAIGN"],
    ["Fashion — festive edit", "1fCgRS8imXdQwJPFoB4fXJkY4ub9qREOC", "CAMPAIGN"],
    ["Flash Sale — teal", "1lEEKTsIt18leaZABrEe8XF6lC7sRUKau", "CAMPAIGN"],
    ["Autumn Brings New Outfits", "1vTOhJm9kJMskFdaOUeswFXWf8MChq-iO", "CAMPAIGN"],
    ["New Arrivals — maroon", "1610uVonTRBLf8DoNm_OvGemqHmNs6L69", "CAMPAIGN"],
    ["New Arrival 2023", "1nc5VsauQH9aWOAluJ4Jd24AZPH6-SjKx", "CAMPAIGN"],
    ["New Arrivals — gold lights", "1SkCM6KB1ANJVH3Ya9ULpH0YAaCzIxBjy", "CAMPAIGN"],
    ["New Collection — dark", "15bEahtcTKW0RVoOto_P5bjNyHQXjsoq7", "CAMPAIGN"],
    ["Everyday Elegance", "1VPl1Xztr0BzGXZVm-otJbEHAAyxqrzh3", "CAMPAIGN"],
    ["Fashion — A Good Look", "1z-VBcce71lA3FFJv3SBSa_Fljd20a9l8", "CAMPAIGN"],
    ["Fashion — Let's Talk About Style", "1OdJZqZJRMPFQfGHwI_u958Tsflke5ov5", "CAMPAIGN"],
    ["A Moment for Fashion", "12aRHiaKJv3OMOiwi5rPFZ3OL5Uv09Dy_", "CAMPAIGN"],
    ["Fashion — A New Age", "1dbp02p9ah2GOSKK7idHiPi_WKLLrKoaG", "CAMPAIGN"],
    ["Christmas & New Year Sale — blue", "1JcLYwjCGKqqqKy_X09igtNszZCVqHvvY", "CAMPAIGN"],
    ["Christmas & New Year Sale — navy", "1ZlcQn4HkurSUUC_Usm1ASiZShrPcNJxs", "CAMPAIGN"],
    ["Zampin Sale — blush", "15flusYYuNto7QAB_td5BSWe9Rq_okvyI", "CAMPAIGN"],
    ["Zampin Sale — grey", "1V9MfahreHHLb-js6MrrIk1AOQjcz08vA", "CAMPAIGN"]
  ];
  var zampinSlides = zampinFiles.map(function (item, i) {
    var slide = {
      url: driveFile(item[1]),
      title: item[0],
      kind: item[2]
    };
    if (item[2] !== 'DECK') slide.thumb = 'assets/images/work/zampin-' + pad2(i + 1) + '.webp';
    return slide;
  });

  function caseSlides(items) {
    return items.map(function (item) {
      return { url: item[1], title: item[0], kind: 'CASE' };
    });
  }

  window.PORTFOLIO_DATA = {
    clients: [
      {
        id: 'allu',
        tabName: 'Allu Cinemas',
        name: 'Allu Cinemas',
        logo: 'assets/icons/allu-cinemas.webp',
        category: 'Freelancing',
        period: 'Freelance',
        role: 'Creative Services · Social Media & Video',
        kicker: 'Freelancing · Cinema · 13 Instagram posts',
        lead: 'Big-screen energy, translated into scroll-stopping social content.',
        description: [
          'Freelance social media and video content for Allu Cinemas — a multi-post campaign built to keep a cinema brand part of the daily conversation. Across 13 Instagram posts, the focus was on a consistent visual identity, sharp short-form edits and content shaped for the way people actually watch on mobile.',
          'Each card above opens the original post on Instagram. The series paired cinematic visuals with platform-native pacing to grow reach and turn attention into action — lifting video views and link clicks through the campaign window.'
        ],
        deliverables: [
          'Social media content calendar',
          'Short-form video editing & motion graphics',
          'Poster and promo creatives',
          'Caption, hashtag & publishing support'
        ],
        tags: ['Freelancing', 'Cinema', 'Reels series', 'Social media'],
        links: [
          { label: 'Google Drive', url: drive.allu, primary: true },
          { label: 'Instagram', url: 'https://www.instagram.com/p/DYzPL7fpm_x/' }
        ],
        metrics: { views: 287, clicks: 641 },
        platform: 'instagram',
        theme: 'allu',
        slides: alluSlides
      },
      {
        id: 'bertandtom',
        tabName: 'Bert & Tom',
        name: 'Bert and Tom India',
        logo: 'assets/icons/bert-tom.webp',
        category: 'Full-time',
        period: 'May 2025 – May 2026',
        role: 'Digital Marketing Specialist',
        kicker: 'Full-time · Brand & events · 2025–2026',
        lead: 'Building a brand presence across social, screens and on-ground events.',
        description: [
          "At Bert and Tom India, I took ownership of building the company's digital presence from the ground up. As a sister company of Brew City Distribution, the business needed a professional online presence to showcase its services and strengthen its brand identity.",
          'I independently designed and developed the company website using Wix, managed website SEO, handled LinkedIn management, planned content, wrote copy and designed campaign creatives. I also coordinated promotional activities and digital assets to maintain consistent brand communication.',
          "The outcome was a professionally developed website, improved digital visibility, an organised LinkedIn presence and a stronger platform to showcase the company's business activities and client portfolio. This project strengthened my ability to manage a complete digital project independently, from planning and execution to optimisation."
        ],
        deliverables: [
          'Website design and development using WIX',
          'Website SEO management and optimisation',
          'LinkedIn page management and brand communication',
          'Content planning, copywriting and publishing',
          'Campaign creatives, product promotions and newsletters',
          'Digital brand presence and client portfolio development'
        ],
        tags: ['Full-time', 'Website Design', 'Wix SEO', 'LinkedIn Management', 'Content Strategy', 'Brand Development'],
        links: [
          { label: 'bertandtom.com', url: site.bert, primary: true }
        ],
        platform: 'case',
        theme: 'bert',
        slides: [
          { url: site.bert, title: 'www.BertandTom.com', thumb: 'assets/images/work/bertandtom-01.webp', kind: 'CASE' }
        ]
      },
      {
        id: 'brewcity',
        tabName: 'Brew City',
        name: 'Brew City Distribution',
        logo: 'assets/icons/brewcity.webp',
        category: 'Full-time',
        period: '2025 – 2026',
        role: 'Social Media & Digital Marketing Specialist',
        kicker: 'Full-time · Distribution · 17 posts · 50 posters',
        lead: 'Turning a beverage distributor into a brand people remember — online and at every pour.',
        description: [
          'Brew City Distribution is the parent company of Bert and Tom India. Working across the beverage portfolio, I coordinated brand and event activity with sales managers, brewing suppliers, bars, restaurants, hotels and hospitality partners across Wisconsin and Illinois — supporting product launches, trade expos, print media and offline marketing.',
          'On the digital side, I managed social content, wrote campaign and newsletter copy, produced brand videos and event coverage, designed promotional creatives, and kept product listings accurate on Untappd and EKOS. The result was a more consistent brand presence and a clearer path from discovery to enquiry.'
        ],
        deliverables: [
          'Brand & event coordination across Wisconsin and Illinois',
          'Newsletter, email & campaign copywriting',
          'Untappd research & EKOS product data',
          'Promotional design, website content & video'
        ],
        tags: ['Distribution', 'Brand awareness', 'Event coordination', 'Email marketing'],
        links: [
          { label: 'brewcitydistribution.com', url: site.brewcity, primary: true },
          { label: 'Google Drive', url: drive.brewcity },
          { label: 'Portfolio Book · Illinois', url: brewPortfolio.illinois },
          { label: 'Portfolio Book · Wisconsin', url: brewPortfolio.wisconsin }
        ],
        metrics: { views: 295, clicks: 617 },
        platform: 'case',
        theme: 'brewcity',
        slides: brewSlides
      },
      {
        id: 'raks',
        tabName: 'Lil & Raks Pallikkoodam',
        name: 'Lil & Raks Pallikkoodam',
        logo: 'assets/icons/raks-pallikkoodam.webp',
        category: 'Full-time',
        period: 'Oct 2024 – Apr 2025',
        role: 'Social Media Specialist, Content Writer, Videographer & Video Editor',
        kicker: 'Full-time · School brand · 44 Instagram reels',
        lead: 'Giving a school brand a voice parents actually stopped to watch.',
        description: [
          'For Lil & Raks Pallikkoodam, I built and ran the social storytelling engine — filming and editing school events, writing captions, managing hashtags and boosts, and shaping a feed that felt warm, energetic and true to campus life. The 44 reels linked above cover admissions, celebrations and everyday moments from around the school.',
          'Beyond the feed, I helped plan and execute flagship events including YEP, Sports Day and Art Week. The reel series gave those moments a longer life online, lifting video views and link clicks and turning campus pride into profile visits and enquiries.'
        ],
        deliverables: [
          'High-quality photo & video for school events',
          'Reel editing, captions, hashtags & boosts',
          'Event planning for YEP, Sports Day & Art Week',
          'Admissions-season social content'
        ],
        tags: ['Full-time', 'Event branding', 'School', 'Reels'],
        links: [
          { label: 'Watch on Instagram', url: 'https://www.instagram.com/reel/DAVwFBSyPYC/', primary: true }
        ],
        metrics: { views: 174, clicks: 538 },
        platform: 'instagram',
        theme: 'raks',
        slides: raksSlides
      },
      {
        id: 'robros',
        tabName: 'Robros',
        name: 'Robros Industries',
        logo: 'assets/icons/robros.webp',
        category: 'Freelancing',
        period: 'Freelance',
        role: 'Social Media Specialist, Product Photographer, Videographer & Video Editor',
        kicker: 'Freelancing · Industrial brand · 24 product visuals',
        lead: 'Industrial products, framed like hero objects.',
        description: [
          'Robros Industries needed its industrial range to look as strong online as it does on the factory floor. As a freelancer, I handled social media planning, product photography, videography and editing — creating clean product visuals, brand films and a consistent visual language across channels.',
          'The content gave the brand a sharper, more credible digital presence and made its products easier for buyers to understand at a glance.'
        ],
        deliverables: [
          'Social media content planning',
          'Product photography & retouching',
          'Brand films & Reels',
          'Posters, catalogues & campaign creatives'
        ],
        tags: ['Freelancing', 'Industrial', 'Product photography', 'Branding'],
        links: [
          { label: 'Google Drive', url: drive.robros, primary: true }
        ],
        platform: 'case',
        theme: 'robros',
        slides: robrosSlides
      },
      {
        id: 'zampin',
        tabName: 'Zampin',
        name: 'Zampin Clothing',
        logo: 'assets/icons/zampin.webp',
        category: 'Freelancing',
        period: 'Freelance',
        role: 'Social Media Specialist, Product Photographer, Videographer & Video Editor',
        kicker: 'Freelancing · Fashion · 50 campaign visuals',
        lead: 'Fashion content built to move — on the feed and on the rack.',
        description: [
          "For Zampin Clothing, I shaped the brand's fashion storytelling across social — styling and shooting product visuals, filming and editing reels, and planning content around launches and seasonal drops. The aim was to make every piece feel aspirational, wearable and easy to shop.",
          'The reel-first approach lifted engagement and gave store and campaign links a clearer route to traffic, with a look and tone that carried from social posts into broader brand assets.'
        ],
        deliverables: [
          'Fashion reels & styling stories',
          'Product & lookbook photography',
          'Launch campaigns & promos',
          'Social media content planning'
        ],
        tags: ['Freelancing', 'Fashion', 'Reels', 'Product photography'],
        links: [
          { label: 'Catalog', url: zampinCatalog, primary: true },
          { label: 'Google', url: 'https://share.google/R9woQR4qXJwgHhMGr' },
          { label: 'Instagram', url: 'https://www.instagram.com/zampin_clothing/' }
        ],
        metrics: { views: 214, clicks: 489 },
        platform: 'case',
        theme: 'zampin',
        slides: zampinSlides
      }
    ],

    /* Tools used in the around-the-work moments of the site */
    marqueeSkills: [
      'Social Media Strategy',
      'Digital Marketing',
      'Content Creation',
      'Event Branding',
      'Videography & Editing',
      'Photography'
    ]
  };
})();
