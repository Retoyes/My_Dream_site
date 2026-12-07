(() => {
  window.RETOYES_VISITOR_DIALOGUES = Object.freeze({
    encounters:{
      "index.html":{
        ru:{floating:"Иногда мне кажется, что эта страница продолжается дальше экрана.",observing:"Здесь легко заметить, когда кто-то возвращается.",reading:"На главной я читаю медленнее. Даже буквы никуда не торопятся."},
        uk:{floating:"Іноді мені здається, що ця сторінка триває далі за екран.",observing:"Тут легко помітити, коли хтось повертається.",reading:"На головній я читаю повільніше. Навіть літери нікуди не поспішають."},
        en:{floating:"Sometimes I think this page continues beyond the screen.",observing:"It is easy to notice when someone returns here.",reading:"I read more slowly on the home page. Even the letters seem unhurried."}
      },
      "music.html":{
        ru:{listening:"Музыка здесь не заканчивается вместе с кассетой. Она остаётся между щелчками.",resting:"Здесь даже паузы звучат так, будто их кто-то специально оставил.",observing:"Я смотрю, как ты выбираешь музыку. Один клик может многое рассказать."},
        uk:{listening:"Музика тут не закінчується разом із касетою. Вона залишається між клацаннями.",resting:"Тут навіть паузи звучать так, ніби їх хтось спеціально залишив.",observing:"Я дивлюся, як ти обираєш музику. Одне натискання може багато розповісти."},
        en:{listening:"The music here doesn't end with the cassette. It lingers between the clicks.",resting:"Even the pauses here sound deliberately placed.",observing:"I watch you choose music. One click can tell quite a lot."}
      },
      "works.html":{
        ru:{decoding:"Кажется, у каждой вещи здесь есть замысел. Я ищу тот, что спрятан между строк.",inspecting:"Я ищу повторяющуюся деталь. Вряд ли она здесь случайно.",reading:"Некоторые проекты хочется рассматривать молча. Этот из таких."},
        uk:{decoding:"Здається, кожна річ тут має задум. Я шукаю той, що захований між рядками.",inspecting:"Я шукаю деталь, що повторюється. Навряд чи вона тут випадково.",reading:"Деякі проєкти хочеться розглядати мовчки. Цей саме такий."},
        en:{decoding:"Everything here seems intentional. I am looking for the meaning hidden between the lines.",inspecting:"I am looking for a detail that repeats. I doubt it is here by accident.",reading:"Some projects are best looked at quietly. This might be one."}
      },
      "memories.html":{
        ru:{reading:"Я стараюсь не листать здесь слишком быстро. Воспоминания не любят спешки.",resting:"На этой странице время ведёт себя осторожнее.",observing:"Люди задерживаются здесь чуть дольше, чем собирались."},
        uk:{reading:"Я намагаюся не гортати тут надто швидко. Спогади не люблять поспіху.",resting:"На цій сторінці час поводиться обережніше.",observing:"Люди затримуються тут трохи довше, ніж планували."},
        en:{reading:"I try not to turn the pages too quickly here. Memories dislike being rushed.",resting:"Time behaves more carefully on this page.",observing:"People tend to stay here a little longer than they intended."}
      },
      "friends.html":{
        ru:{observing:"Здесь много следов других людей. Иногда кажется, что я слышу их разговоры.",listening:"У каждого имени здесь будто есть собственная интонация.",wandering:"Я немного заблудился среди чужих историй. Не уверен, что хочу искать выход."},
        uk:{observing:"Тут багато слідів інших людей. Іноді здається, що я чую їхні розмови.",listening:"У кожного імені тут ніби є власна інтонація.",wandering:"Я трохи заблукав серед чужих історій. Не певен, що хочу шукати вихід."},
        en:{observing:"There are traces of many people here. Sometimes I think I can hear their conversations.",listening:"Every name here seems to have its own intonation.",wandering:"I got lost among other people's stories. I am not sure I want to find the way out."}
      },
      "guestbook.html":{
        ru:{reading:"Я читаю записи не по порядку. Так иногда узнаёшь о человеке больше.",observing:"Кажется, эта страница хранит больше голосов, чем видно сначала.",sleeping:"Я чуть не уснул над записями. Здесь просто спокойно."},
        uk:{reading:"Я читаю записи не за порядком. Так іноді дізнаєшся про людину більше.",observing:"Здається, ця сторінка зберігає більше голосів, ніж видно спочатку.",sleeping:"Я ледь не заснув над записами. Тут просто спокійно."},
        en:{reading:"I read the entries out of order. Sometimes that tells you more about a person.",observing:"This page holds more voices than you might notice at first.",sleeping:"I nearly fell asleep over these entries. It is simply peaceful here."}
      }
    },
    "secret-home-rhombus": {
      ru: {
        line: "О. Ты заметил маленькую вещь на стене. Большинство проходит мимо.",
        questions: [
          ["Ты знал о ней?", "Я замечаю многое. Это не значит, что я понимаю увиденное."],
          ["Что означает четвёрка?", "Некоторые числа — ответы. Некоторые просто хотят, чтобы их нашли."],
          ["Есть ещё такие вещи?", "Разумеется. Но если я покажу, это уже не будет находкой."]
        ]
      },
      uk: {
        line: "О. Ти помітив маленьку річ на стіні. Більшість проходить повз.",
        questions: [
          ["Ти знав про неї?", "Я помічаю багато чого. Це не означає, що я розумію побачене."],
          ["Що означає четвірка?", "Деякі числа — відповіді. Деякі просто хочуть, щоб їх знайшли."],
          ["Є ще такі речі?", "Звісно. Але якщо я покажу, це вже не буде знахідкою."]
        ]
      },
      en: {
        line: "Oh. You noticed the little thing on the wall. Most people walk past it.",
        questions: [
          ["Did you know it was there?", "I notice many things. That doesn't mean I understand them."],
          ["What does the four mean?", "Some numbers are answers. Some only want to be found."],
          ["Are there more?", "Of course. But if I show you, it won't be a discovery."]
        ]
      }
    },
    "secret-second-floor": {
      ru: {
        line: "Так ты всё-таки нашёл проход. Я думал, он ещё немного побудет закрытым.",
        questions: [
          ["Ты знал, что там?", "Знать — слишком громкое слово. Я слышал, как там меняют мебель."],
          ["Почему ты не рассказал?", "Ты ведь не спрашивал. Да и тогда это было бы не так интересно."],
          ["Ты там бывал?", "Однажды. Или мне приснилось, что я вернулся."]
        ]
      },
      uk: {
        line: "То ти все-таки знайшов прохід. Я думав, він ще трохи побуде зачиненим.",
        questions: [
          ["Ти знав, що там?", "Знати — надто гучне слово. Я чув, як там пересувають меблі."],
          ["Чому ти не розповів?", "Ти ж не питав. Та й тоді це було б не так цікаво."],
          ["Ти там бував?", "Одного разу. Або мені наснилося, що я повернувся."]
        ]
      },
      en: {
        line: "So you found the passage after all. I thought it would stay closed a little longer.",
        questions: [
          ["Did you know what was there?", "Know is a rather loud word. I heard someone moving furniture."],
          ["Why didn't you tell me?", "You didn't ask. And it would've been less interesting."],
          ["Have you been there?", "Once. Or perhaps I dreamed I came back."]
        ]
      }
    }
  });
})();