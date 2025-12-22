"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "en" | "es"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.bridal": "Bridal",
    "nav.services": "Services",
    "nav.makeupLessons": "Makeup Lessons",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.blog": "Blog",

    // Hero Section
    "hero.subtitle": "Wedding Makeup Artist",
    "hero.title": "Wedding Makeup & Special Event Looks by Gabriela Alvarez",
    "hero.description":
      "Because the softest, elegant and most timeless version of you deserves to shine on the day you'll remember forever.",
    "hero.cta": "Learn More",

    // Intro Statement
    "intro.title": "Elevate Your Bridal Beauty Journey With My Bespoke Makeup Style & Exclusive Lessons.",
    "intro.description":
      "Specializing in creating effortless, fresh and flawless makeup for the modern bride. I believe in enhancing your natural beauty while providing a peaceful, luxurious experience that makes you feel supported and cherished on your special day.",

    // Gallery
    "gallery.softGlam": "Bridal Soft Glam",
    "gallery.radiant": "Radiant Bride",
    "gallery.timeless": "Timeless Elegance",

    // About Preview
    "about.subtitle": "Behind the Brush",
    "about.title": "Hi, I'm Gabriela\nAlvarez",
    "about.role": "Your Wedding Makeup Artist & Beauty Guide",
    "about.description1":
      "Every bride has a unique story, and I believe your makeup should reflect the most authentic, radiant version of yourself. With years of experience in bridal artistry, I specialize in creating looks that enhance your natural beauty while making you feel confident and beautiful.",
    "about.description2":
      "My approach combines technical expertise with a warm, supportive presence—because your wedding day experience should be as beautiful as the final result.",
    "about.secrets": "Learn About My Makeup Secrets",
    "about.products": "View My Favourite Products",
    "about.findDate": "Find Your Date in My Wedding Day",
    "about.cta": "Read My Story",

    // About Page
    "about.hero.title1": "Behind the",
    "about.hero.title2": "Makeup Artist",
    "about.hero.intro":
      "Hello, I'm Gabriela.\n\nI specialize in creating effortless, fresh and polished makeup for the modern bride. I am passionate about makeup, skincare and working in the world of weddings.\n\nI believe in creating fun, memorable makeup experiences that leave you feeling confident, happy and calm. I take pride in my makeup style and ensure that every bride feels radiant and confident on their special day. From the first consultation to the final touch up I am committed to making your wedding day truly memorable.",
    "about.hero.cta": "BOOK A DISCOVERY CALL",

    "about.journey.title1": "It all started out",
    "about.journey.title2": "with my heart",
    "about.journey.title3": "telling me that I",
    "about.journey.title4": "wanted a change.",
    "about.journey.p1":
      "My journey as a makeup artist began from my own experience. My mother was a beautician when I was growing up, she owned a salon for over 20 years and then went on to be a freelance makeup artist. She was always teaching me tricks and tips about skincare and makeup. Most teenage girls had posters of pop stars and boy bands when they are young, I was always drawn to the makeup in VOGUE, Glamour and Marie Claire magazines and I used to tear beauty campaigns from magazines and put them on my wall.",
    "about.journey.p2":
      "In 2015 my mother passed away from cancer, it was the hardest thing I have ever had to go through. It taught me life is short and you have to follow your dreams. So, I did just that.",
    "about.journey.p3":
      "I had spent years working in the corporate world, feeling unfulfilled and longing for something more meaningful. I decided to take a leap of faith and start out on my own. I trained at prestigious makeup academies under several top makeup artists and photographers while still working my day job. After I finished my qualification I started to do makeup jobs on the side building my business until one day I took the leap, quit my job and I have never looked back. Becoming a makeup artist was a dream of mine and I could not imagine doing anything else now. I wanted to do a job I was passionate about, that I could meet people and make them feel confident in their own skin.",

    "about.quote.text":
      "I am passionate about making sure my brides are relaxed, calm and happy on their wedding morning so they can begin their big day looking and feeling their absolute best.",

    "about.expertise.title": "EXPERTISE",
    "about.expertise.description":
      "I believe that you can never know everything so I continue to train myself. Being a makeup artist for weddings is my passion but it isn't where it ends. I am constantly challenging myself by throwing myself into exciting photoshoots, attending masterclasses by the top makeup artists and brands such as NARS, Tom Ford, MAC, Armani, Bobbi Brown and Charlotte Tilbury to name a few and pushing boundaries by experimenting with new trends, styles and techniques that I learn.",

    "about.bespoke.title": "BESPOKE",
    "about.bespoke.description":
      "I believe every bride is unique and deserves their own bespoke experience on their wedding day. I love creating natural and flawless looks that accentuates the natural beauty of my brides.",

    "about.funFacts.subtitle": "BEHIND THE BRUSH",
    "about.funFacts.title": "FUN FACTS & FAVOURITES",
    "about.funFacts.intro":
      "When I am not doing makeup I love to spend time with my family. Things I love and I will always make time for include: spending time with my loved ones, selfcare, being by the sea, luxurious shower gels/oils, a good skincare routine, perfume, new pyjamas, soft loungewear, a takeaway coffee from my favourite coffee shop, sea swimming, travelling and going out for dinner.",
    "about.funFacts.fact1":
      "I love living by the sea. It's calming and grounding and I feel extremely grateful to have the opportunity to live near the beach.",
    "about.funFacts.fact2":
      "I am a big believer in selfcare. I love a luxurious shower gel/oil, it feels like a real luxury and I am all for something small that can bring you joy every day.",
    "about.funFacts.fact3":
      "My favourite perfume reminds me of special moments. Every day I wear it the scent brings back all the emotion.",
    "about.funFacts.fact4":
      "I love buying myself fresh flowers and lighting a candle when I am working from home. I am a big believer a calm environment brings out my best work.",
    "about.funFacts.fact5": "My favourite drink is a flat white on a weekday and a cocktail on a weekend.",

    // Bridal Experience
    "experience.subtitle": "Allow Me To Enhance Your Special Day",
    "experience.title": "With My Bespoke Makeup Services",
    "experience.lessons": "Bespoke Lessons",
    "experience.enhancing": "Enhancing One's",
    "experience.beauty": "BEAUTY",
    "experience.description1":
      "I offer 1:1 makeup lessons, small groups and larger group masterclasses and lessons depending on what you require and helps you.",
    "experience.description2":
      "Every lesson is designed to give you skills and techniques that will help whilst enjoying your makeup journey, answering any difficult questions over coffee.",
    "experience.cta": "What to Know More?",

    // Quote Section
    "quote.title1": "I think it's",
    "quote.title2": "meant to be",
    "quote.subtitle": "A BRIDE ON HER MOST BEAUTIFUL READY JOURNEY",

    // Footer
    "footer.services": "Services",
    "footer.bridal": "Bridal",
    "footer.specialEvents": "Special Events",
    "footer.lessons": "Makeup Lessons",
    "footer.blog": "Read the Blog",
    "footer.info": "Info",
    "footer.contactMe": "Contact Me",
    "footer.policies": "Policies",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms & Conditions",
    "footer.weddingMakeup": "WEDDING MAKEUP",
    "footer.copyright": "© Gabriela Alvarez 2024 | All Rights Reserved",

    // Bridal Page
    "bridal.hero.subtitle": "An Experience You'll Always Remember",
    "bridal.hero.title1": "Look Your Best on",
    "bridal.hero.title2": "Your Special Day",
    "bridal.hero.description":
      "Every bride wants their wedding day to be the most special and memorable day of their life. I would love to be a part of your wedding and help create an effortless and flawless look that accentuates your natural beauty.",
    "bridal.hero.cta": "Save The Date",

    "bridal.process.title": "The Process",
    "bridal.process.subtitle": "How We Work Together",
    "bridal.process.step1.title": "Contact Form",
    "bridal.process.step1.content":
      "Pop me a message on my contact form with as much information as possible about your special day. I will then send you over my pricelist and availability for a discovery call.",
    "bridal.process.step2.title": "Discovery Call",
    "bridal.process.step2.content":
      "A discovery call is offered to every bride looking to book with me. It is the first opportunity to get to know one another on a more personal level and talk about your wedding. I will answer all your questions about how my bespoke makeup service works on your wedding day.",
    "bridal.process.step3.title": "Your Bridal Trial",
    "bridal.process.step3.content":
      'Trials are such an exciting and fun part of your wedding process. It is a time for us to create the look you want for your wedding day. No bride is the same so it is important to me that we take our time to understand the look you want and make sure you feel like "YOU" on your wedding day.',
    "bridal.process.step4.title": "Your Wedding Day",
    "bridal.process.step4.content":
      "I understand that every bride wants their wedding day to be the most special and memorable day of their life. I am passionate about making sure my brides are relaxed, calm and happy on their wedding morning so they can begin their big day looking and feeling their absolute best.",

    "bridal.trial.subtitle": "Your",
    "bridal.trial.title": "Bridal Trial",
    "bridal.trial.p1": "Remember that magical moment when you said \"yes\" to your dress? ✨",
    "bridal.trial.p2":
      "The bridal trial is that same moment, but with your makeup: the \"Say Yes to the Makeup\".",
    "bridal.trial.p3":
      "Many brides believe that the trial is only for the makeup artist's benefit, but the reality is that it's designed especially for you. This space is your opportunity to experiment, adjust, and discover the look that reflects your essence. Here we define together the style, colors, and every detail, without the time pressure you'll have on your wedding day.",
    "bridal.trial.p4":
      "It will be an encounter full of fun, laughter, and makeup, where you can see yourself, feel yourself, and recognize yourself in the image that reflects your essence. Additionally, the trial also allows us to rule out any possible allergy or reaction to the products, ensuring that everything is safe and perfect for you.",
    "bridal.trial.p5":
      "The trial gives you peace of mind and security, because you'll know that on your big day everything will be perfectly taken care of.",
    "bridal.trial.p6":
      "Trials are held approximately 3 to 6 months prior to your wedding day. Investing in your bridal trial is giving yourself peace, confidence, and the certainty that your makeup will be as unforgettable as your dress.",

    "bridal.weddingDay.subtitle": "Your",
    "bridal.weddingDay.title": "Wedding Day",
    "bridal.weddingDay.p1":
      "The big day has arrived, the one you dreamed of and waited for with so much excitement. My commitment is that you live each moment with calm and joy, knowing that your makeup is in expert and caring hands.",
    "bridal.weddingDay.p2":
      "At this stage there are no improvisations: everything we defined in your bridal trial comes to life. I will ensure that every detail is perfectly aligned with your essence, so that when you look in the mirror you see reflected the image that conveys your beauty and your story.",
    "bridal.weddingDay.p3":
      "And if you didn't have your bridal trial, don't worry: your makeup will turn out equally amazing, because my experience and dedication are focused on bringing out the best in you and adapting to your needs in the moment.",
    "bridal.weddingDay.p4":
      "On this very special day I don't want to be \"just another vendor\". I want to be your companion, a friend who calms you, who is there for you and who accompanies you in every moment of your preparation.",
    "bridal.weddingDay.p5":
      "While you enjoy being surrounded by your loved ones, I will be there to ensure that your look stays impeccable, fresh and radiant throughout the entire day. This moment is not just makeup, it's a ritual of trust, tranquility and celebration.",
    "bridal.weddingDay.p6":
      "Your wedding day deserves to have everything live up to your dream… and my mission is for you to live it with the certainty that you shine with your own light. ✨",
    "bridal.weddingDay.priceLabel": "Prices start",
    "bridal.weddingDay.price": "FROM $250",
    "bridal.weddingDay.cta": "Get in touch to request a bespoke quote",
    "bridal.weddingDay.note": "For peak season, please be aware a minimum spend may apply.",

    "bridal.cta.title": "Ready to Get Started?",
    "bridal.cta.description": "Fill out the contact form and tell me about your special day. I'll respond within 24-48 hours to schedule your discovery call.",
    "bridal.cta.button": "Go to Contact Form",

    // Services Page
    "services.hero.title": "Signature Services",
    "services.hero.subtitle": "MAKEUP SERVICES & PRICELIST",
    "services.hero.description":
      "Welcome to my signature service guide. I specialise in enhancing your natural beauty for every occasion. Whether you are a bride-to-be looking for the perfect bridal makeup, a bespoke makeup lesson to elevate your makeup skills or are you seeking an expertly elegant occasional makeup look. I am here to create a personalised look that will make you feel elevated and beautiful in your own skin. I will ensure you feel confident and happy whatever the occasion.",
    "services.hero.cta": "Book Now",

    "services.cards.lessons.title": "MAKEUP",
    "services.cards.lessons.accent": "LESSONS",
    "services.cards.lessons.subtitle": "BESPOKE 1:1 LESSONS, GROUP LESSONS AND MASTERCLASSES",
    "services.cards.lessons.description":
      "I love teaching clients how to create an everyday makeup look that enhances their features and makes doing their makeup simple but long lasting. I am passionate about making you feel confident in your own skin and I love to show you skills and tricks that can make applying makeup more fun and effortless. I want you to have the skills to be able to feel like you can be the best version of yourself. My lessons are a combination of talking, listening, observing and doing. I'll explain everything I do in detail, guiding you through step by step.",

    "services.cards.bridal.title": "BRIDAL",
    "services.cards.bridal.accent": "MAKEUP",
    "services.cards.bridal.subtitle": "ELEVATED, FRESH AND POLISHED MAKEUP FOR THE MODERN BRIDE",
    "services.cards.bridal.description":
      'Choosing the "right" make-up artist is an important decision. You have chosen the perfect dress, an amazing photographer but to complete the look, a professional makeup artist is essential. Every bride deserves to look beautiful and confident on her wedding day. I love creating natural and flawless looks that accentuates the natural beauty of my brides. I believe makeup should be bespoke to you, your skin tone and type, seen rather than felt on the skin, ensuring a natural feel is so important to me.',

    "services.cards.occasional.title": "OCCASIONAL",
    "services.cards.occasional.accent": "MAKEUP",
    "services.cards.occasional.subtitle": "MODERN AND FRESH MAKEUP TO ELEVATE ANY SPECIAL OCCASION",
    "services.cards.occasional.description":
      "Elegant and effortless makeup for those special occasions you want to look extra special and feel confident in your own skin. You will be able to sit back and relax on the day with the confidence that you are in my capable hands.",

    "services.cards.cta": "Learn More",

    "services.booking.title": "How to Book",
    "services.booking.description": "Getting started is simple. Follow these steps to begin your journey.",
    "services.booking.step1.number": "01",
    "services.booking.step1.title": "Contact Form",
    "services.booking.step1.description":
      "Pop me a message on my contact form with as much information as possible about the service you would like. I will then send you over my pricelist and availability for a discovery call.",
    "services.booking.step2.number": "02",
    "services.booking.step2.title": "Discovery Call",
    "services.booking.step2.description":
      "A discovery call is offered to every bride or client looking to book with me. It is the first opportunity to get to know one another on a more personal level and talk about your wedding, makeup lesson or occasion. I will answer all your questions about how my bespoke makeup service works.",
    "services.booking.cta": "Pricelist",

    "services.testimonial.name": "Emily",
    "services.testimonial.quote":
      "\"You're so talented Gabriela, and I can't thank you enough for making us all feel so amazing.\"",
    "services.testimonial.text":
      "I don't even think I can put into words how much it meant to me to have you do our makeup for the wedding. You are such a beautiful, calm and kind person to spend time with. You're so talented Gabriela, and I can't thank you enough for making us all feel so amazing. So many people said how pretty the makeup looked on everyone. You were so thoughtful and kind helping with all the little details, I felt like you were part of the family/party. Everyone LOVED you and commented how wonderful you had been. Thank you for being part of such a special, intimate moment in our lives.",

    // Makeup Lessons Page
    "lessons.hero.subtitle": "FEELING OVERWHELMED WITH MAKEUP?",
    "lessons.hero.title": "LET'S TEACH YOU\nALL THE SECRETS",
    "lessons.hero.location": "BESPOKE MAKEUP LESSONS",
    "lessons.hero.city": ", Florida",

    "lessons.intro.subtitle": "INTRODUCING YOUR",
    "lessons.intro.title": "MAKEUP LESSON",
    "lessons.intro.description":
      "I offer several different makeup lesson options. Would you prefer to have a makeup lesson in person, in the comfort of your own home or virtually? Would you like to have a group of friends over and to arrange a girls makeup masterclass? Or would you like to do a lesson with your sister, mom or best friend. There are lots of different options to suit your needs. Virtual lessons are great if you are time sensitive or live far away. In person lessons are great if you work better seeing and holding products and require a more in depth approach to your lesson.",

    "lessons.bespoke.title": "WELCOME TO MY BESPOKE MAKEUP LESSONS",
    "lessons.bespoke.p1":
      "A bespoke makeup lesson is perfect for you if you find you often find doing your makeup is a challenge or a chore.",
    "lessons.bespoke.p2":
      "I love teaching clients how to create an everyday makeup look that enhances their features and makes doing their makeup simple but long lasting.",
    "lessons.bespoke.p3":
      "I am passionate about making you feel confident in your own skin and I love to show you techniques and tricks that can make applying makeup more fun and effortless. I want you to have the skills to be able to feel like you can be the best version of yourself.",
    "lessons.bespoke.p4":
      "My lessons are interactive. I'll explain everything I do in detail, guiding you through step by step and then help you do each step on yourself.",
    "lessons.bespoke.cta1": "READY TO ELEVATE",
    "lessons.bespoke.cta2": "your everyday makeup routine?",

    "lessons.howItWorks.title": "HOW IT WORKS",
    "lessons.howItWorks.step1.title": "GET IN TOUCH",
    "lessons.howItWorks.step1.description":
      "Pop me a message on my contact form with as much information as possible about what you would like to focus on in your makeup lesson.",
    "lessons.howItWorks.step2.title": "CUSTOMISE",
    "lessons.howItWorks.step2.description":
      "Once I receive your inquiry I will get back to you with a few questions about your current routine and ask you what you would like to focus on learning throughout your lesson. I will get you to send me a picture of your makeup bag and let you know my availability and the best lesson that will work for what you would like to learn.",
    "lessons.howItWorks.step3.title": "LEARN",
    "lessons.howItWorks.step3.description":
      "In your lesson there will be a bit of talking, listening, observing and doing. I'll explain everything I do in detail, guiding you through step by step. At the end of the lesson I will send you over a list of the products we used along with a guide of the key steps and tips we went through that day. This allows you to look back and refer to if you need a reminder.",

    "lessons.pricing.title": "PRICING",
    "lessons.pricing.oneOnOne.title": "1:1 LESSONS",
    "lessons.pricing.oneOnOne.price": "$150",
    "lessons.pricing.oneOnOne.duration": "1.5 Hours",
    "lessons.pricing.masterclass.title": "MASTERCLASS",
    "lessons.pricing.masterclass.price": "$100 PP",
    "lessons.pricing.masterclass.duration": "2 Hours",
    "lessons.pricing.startingFrom": "STARTING FROM",
    "lessons.pricing.included": "WHAT'S INCLUDED",
    "lessons.pricing.cta": "ENQUIRE NOW",

    "lessons.pricing.oneOnOne.item1": "Learning the importance of a skincare routine and how it affects your makeup.",
    "lessons.pricing.oneOnOne.item2": "Foundations - formulas, application and getting your product to last",
    "lessons.pricing.oneOnOne.item3": "Cream versus powder products - when to use them and how they work together",
    "lessons.pricing.oneOnOne.item4":
      "Color analysis - undertones, color correction, concealer versus corrector and what suits you.",
    "lessons.pricing.oneOnOne.item5": "Face and eye shapes and how where we apply our makeup and the affects.",
    "lessons.pricing.oneOnOne.item6": "Questions - open to answering any questions about your makeup concerns",

    "lessons.pricing.masterclass.item1": "You'll learn an everyday makeup look that feels quick and simple to apply.",
    "lessons.pricing.masterclass.item2":
      "Helping you to create a capsule makeup collection that is specific to your needs.",
    "lessons.pricing.masterclass.item3": "Understanding different face shapes and being able to identify your own.",
    "lessons.pricing.masterclass.item4": "Discussing any questions or concerns you have about makeup",
    "lessons.pricing.masterclass.item5": "My top product recommendations to add to your makeup bag",

    "lessons.artist.subtitle": "YOUR ARTIST",
    "lessons.artist.name": "GABRIELA ALVAREZ | MAKEUP ARTIST",
    "lessons.artist.p1":
      "I am passionate about makeup, skincare and working in the world of weddings. I pride myself on listening to my clients' requirements. We will take time to discuss your makeup concerns and current routine. After working in the beauty and makeup industry over the last 8 years I know what products I love and most importantly what works best. I want you to feel confident in your skin and to enjoy putting on your makeup.",
    "lessons.artist.p2":
      "I also love good skincare. I believe the key to flawless makeup starts with a good skincare routine. I am a true skincare junkie, always researching and trialing new products to learn how they will work with different skin types. I can provide advice and tips on how to achieve the best skin base for your makeup.",
    "lessons.artist.p3":
      "Most of all, I believe in creating fun, memorable makeup experiences that leave you feeling confident, happy and calm.",
    "lessons.artist.signature": "Gabriela Alvarez",
    "lessons.artist.cta": "LEARN MORE",
  },
  es: {
    // Navigation
    "nav.bridal": "Novias",
    "nav.services": "Servicios",
    "nav.makeupLessons": "Clases de Maquillaje",
    "nav.about": "Sobre Mí",
    "nav.contact": "Contacto",
    "nav.blog": "Blog",

    // Hero Section
    "hero.subtitle": "Maquilladora de Bodas",
    "hero.title": "Maquillaje de Bodas y Eventos Especiales por Gabriela Alvarez",
    "hero.description":
      "Porque la versión más suave, elegante y atemporal de ti merece brillar en el día que recordarás para siempre.",
    "hero.cta": "Saber Más",

    // Intro Statement
    "intro.title":
      "Eleva Tu Experiencia de Belleza Nupcial Con Mi Estilo de Maquillaje Personalizado y Lecciones Exclusivas.",
    "intro.description":
      "Especializada en crear maquillaje sin esfuerzo, fresco e impecable para la novia moderna. Creo en realzar tu belleza natural mientras proporciono una experiencia pacífica y lujosa que te hace sentir apoyada y querida en tu día especial.",

    // Gallery
    "gallery.softGlam": "Soft Glam Nupcial",
    "gallery.radiant": "Novia Radiante",
    "gallery.timeless": "Elegancia Atemporal",

    // About Preview
    "about.subtitle": "Detrás del Pincel",
    "about.title": "Hola, Soy Gabriela\nAlvarez",
    "about.role": "Tu Maquilladora de Bodas y Guía de Belleza",
    "about.description1":
      "Cada novia tiene una historia única, y creo que tu maquillaje debe reflejar la versión más auténtica y radiante de ti misma. Con años de experiencia en el arte nupcial, me especializo en crear looks que realzan tu belleza natural mientras te hacen sentir segura y hermosa.",
    "about.description2":
      "Mi enfoque combina experiencia técnica con una presencia cálida y de apoyo, porque tu experiencia del día de la boda debe ser tan hermosa como el resultado final.",
    "about.secrets": "Conoce Mis Secretos de Maquillaje",
    "about.products": "Ver Mis Productos Favoritos",
    "about.findDate": "Encuentra Tu Fecha en Mi Día de Boda",
    "about.cta": "Lee Mi Historia",

    // About Page
    "about.hero.title1": "Detrás de la",
    "about.hero.title2": "Maquilladora",
    "about.hero.intro":
      "Hola, soy Gabriela.\n\nMe especializo en crear maquillaje sin esfuerzo, fresco y pulido para la novia moderna. Soy apasionada del maquillaje, el cuidado de la piel y trabajar en el mundo de las bodas.\n\nCreo en crear experiencias de maquillaje divertidas y memorables que te dejen sintiéndote segura, feliz y tranquila. Me enorgullezco de mi estilo de maquillaje y me aseguro de que cada novia se sienta radiante y segura en su día especial. Desde la primera consulta hasta el último retoque, estoy comprometida a hacer que tu día de boda sea verdaderamente memorable.",
    "about.hero.cta": "RESERVA UNA LLAMADA DE DESCUBRIMIENTO",

    "about.journey.title1": "Todo comenzó",
    "about.journey.title2": "con mi corazón",
    "about.journey.title3": "diciéndome que",
    "about.journey.title4": "quería un cambio.",
    "about.journey.p1":
      "Mi viaje como maquilladora comenzó desde mi propia experiencia. Mi madre era esteticista cuando yo estaba creciendo, tuvo un salón por más de 20 años y luego se convirtió en maquilladora independiente. Siempre me enseñaba trucos y consejos sobre el cuidado de la piel y el maquillaje. La mayoría de las adolescentes tenían pósters de estrellas del pop y boy bands cuando eran jóvenes, yo siempre me sentía atraída por el maquillaje en las revistas VOGUE, Glamour y Marie Claire y solía arrancar las campañas de belleza de las revistas y ponerlas en mi pared.",
    "about.journey.p2":
      "En 2015 mi madre falleció de cáncer, fue lo más difícil que he tenido que atravesar. Me enseñó que la vida es corta y tienes que seguir tus sueños. Así que, eso hice.",
    "about.journey.p3":
      "Había pasado años trabajando en el mundo corporativo, sintiéndome insatisfecha y anhelando algo más significativo. Decidí dar un salto de fe y empezar por mi cuenta. Me formé en prestigiosas academias de maquillaje bajo varios maquilladores y fotógrafos de primer nivel mientras aún trabajaba en mi empleo diario. Después de terminar mi formación, comencé a hacer trabajos de maquillaje por el lado construyendo mi negocio hasta que un día di el salto, renuncié a mi trabajo y nunca miré atrás. Convertirme en maquilladora era un sueño mío y no podría imaginar hacer otra cosa ahora. Quería hacer un trabajo que me apasionara, donde pudiera conocer personas y hacerlas sentir seguras en su propia piel.",

    "about.quote.text":
      "Me apasiona asegurarme de que mis novias estén relajadas, tranquilas y felices en la mañana de su boda para que puedan comenzar su gran día viéndose y sintiéndose absolutamente lo mejor.",

    "about.expertise.title": "EXPERIENCIA",
    "about.expertise.description":
      "Creo que nunca puedes saberlo todo, así que continúo formándome. Ser maquilladora de bodas es mi pasión pero no es donde termina. Constantemente me desafío a mí misma lanzándome a emocionantes sesiones de fotos, asistiendo a masterclasses de los mejores maquilladores y marcas como NARS, Tom Ford, MAC, Armani, Bobbi Brown y Charlotte Tilbury por nombrar algunas y empujando los límites experimentando con nuevas tendencias, estilos y técnicas que aprendo.",

    "about.bespoke.title": "PERSONALIZADO",
    "about.bespoke.description":
      "Creo que cada novia es única y merece su propia experiencia personalizada en su día de boda. Me encanta crear looks naturales e impecables que acentúan la belleza natural de mis novias.",

    "about.funFacts.subtitle": "DETRÁS DEL PINCEL",
    "about.funFacts.title": "DATOS CURIOSOS Y FAVORITOS",
    "about.funFacts.intro":
      "Cuando no estoy haciendo maquillaje me encanta pasar tiempo con mi familia. Las cosas que amo y para las que siempre hago tiempo incluyen: pasar tiempo con mis seres queridos, autocuidado, estar junto al mar, geles/aceites de ducha lujosos, una buena rutina de cuidado de la piel, perfume, pijamas nuevos, ropa cómoda, un café para llevar de mi cafetería favorita, nadar en el mar, viajar y salir a cenar.",
    "about.funFacts.fact1":
      "Me encanta vivir cerca del mar. Es calmante y reconfortante y me siento extremadamente agradecida de tener la oportunidad de vivir cerca de la playa.",
    "about.funFacts.fact2":
      "Soy una gran creyente en el autocuidado. Me encanta un gel/aceite de ducha lujoso, se siente como un verdadero lujo y estoy a favor de algo pequeño que pueda traerte alegría cada día.",
    "about.funFacts.fact3":
      "Mi perfume favorito me recuerda momentos especiales. Cada día que lo uso el aroma trae de vuelta todas las emociones.",
    "about.funFacts.fact4":
      "Me encanta comprarme flores frescas y encender una vela cuando trabajo desde casa. Creo firmemente que un ambiente tranquilo saca lo mejor de mi trabajo.",
    "about.funFacts.fact5": "Mi bebida favorita es un flat white entre semana y un cóctel el fin de semana.",

    // Bridal Experience
    "experience.subtitle": "Permíteme Realzar Tu Día Especial",
    "experience.title": "Con Mis Servicios de Maquillaje Personalizados",
    "experience.lessons": "Lecciones Personalizadas",
    "experience.enhancing": "Realzando la",
    "experience.beauty": "BELLEZA",
    "experience.description1":
      "Ofrezco clases de maquillaje 1:1, grupos pequeños y masterclasses para grupos más grandes dependiendo de lo que necesites y te ayude.",
    "experience.description2":
      "Cada lección está diseñada para darte habilidades y técnicas que te ayudarán mientras disfrutas de tu viaje de maquillaje, respondiendo cualquier pregunta difícil mientras tomamos un café.",
    "experience.cta": "¿Quieres Saber Más?",

    // Quote Section
    "quote.title1": "Creo que está",
    "quote.title2": "destinado a ser",
    "quote.subtitle": "UNA NOVIA EN SU VIAJE MÁS HERMOSO",

    // Footer
    "footer.services": "Servicios",
    "footer.bridal": "Novias",
    "footer.specialEvents": "Eventos Especiales",
    "footer.lessons": "Clases de Maquillaje",
    "footer.blog": "Leer el Blog",
    "footer.info": "Info",
    "footer.contactMe": "Contáctame",
    "footer.policies": "Políticas",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos y Condiciones",
    "footer.weddingMakeup": "MAQUILLAJE DE BODAS",
    "footer.copyright": "© Gabriela Alvarez 2024 | Todos los Derechos Reservados",

    // Bridal Page
    "bridal.hero.subtitle": "Una Experiencia Que Vas a Sentir en el Corazón",
    "bridal.hero.title1": "Luce Lo Mejor en",
    "bridal.hero.title2": "Tu Día Especial",
    "bridal.hero.description":
      "Cada novia quiere que su día de boda sea el día más especial y memorable de su vida. Me encantaría ser parte de tu boda y ayudar a crear un look sin esfuerzo e impecable que acentúe tu belleza natural.",
    "bridal.hero.cta": "Reserva Tu Fecha",

    "bridal.process.title": "El Proceso",
    "bridal.process.subtitle": "Cómo Trabajamos Juntas",
    "bridal.process.step1.title": "Formulario de Contacto",
    "bridal.process.step1.content":
      "Envíame un mensaje en mi formulario de contacto con toda la información posible sobre tu día especial. Luego te enviaré mi lista de precios y disponibilidad para una llamada de descubrimiento.",
    "bridal.process.step2.title": "Llamada de Descubrimiento",
    "bridal.process.step2.content":
      "Este espacio está diseñado para que te sientas escuchada y acompañada desde el primer momento. La llamada de descubrimiento no es una llamada de ventas, sino un encuentro cercano para conocernos, conversar sobre tus ideas y expectativas, y descubrir si juntas logramos esa conexión especial que hará de tu experiencia algo único.\n\nMi interés siempre será servirte, no venderte. Durante 20 a 30 minutos, de manera totalmente gratuita, podrás compartir tus sueños y necesidades, mientras yo te muestro cómo puedo acompañarte en tu gran día.\n\nLa llamada puede ser:\n\n• A solas contigo, para un espacio íntimo y personal.\n\n• Con tus damas, madre o suegra, si deseas que ellas también participen en la conversación.\n\n• Con tus wedding planners, en caso de que quieras integrar la planificación general de tu boda.\n\nSi deseas agendar tu llamada de descubrimiento, solo necesitas completar el formulario de contacto anterior.",
    "bridal.process.step3.title": "Tu Prueba Nupcial",
    "bridal.process.step3.content":
      'Las pruebas son una parte emocionante y divertida de tu proceso de boda. Es el momento para crear el look que deseas para tu día de boda. Ninguna novia es igual, así que es importante para mí que nos tomemos nuestro tiempo para entender el look que quieres y asegurarnos de que te sientas "TÚ MISMA" en tu día de boda.',
    "bridal.process.step4.title": "Tu Día de Boda",
    "bridal.process.step4.content":
      "Entiendo que cada novia quiere que su día de boda sea el día más especial y memorable de su vida. Me apasiona asegurarme de que mis novias estén relajadas, tranquilas y felices en la mañana de su boda para que puedan comenzar su gran día viéndose y sintiéndose absolutamente lo mejor.",

    "bridal.trial.subtitle": "Tu",
    "bridal.trial.title": "Prueba Nupcial",
    "bridal.trial.p1": "¿Recuerdas ese instante mágico en el que dijiste \"sí\" a tu vestido? ✨",
    "bridal.trial.p2":
      "La prueba nupcial es ese mismo momento, pero con tu maquillaje: el \"Say Yes to the Makeup\".",
    "bridal.trial.p3":
      "Muchas novias creen que la prueba es solo para beneficio de la maquillista, pero la realidad es que está pensada especialmente para ti. Este espacio es tu oportunidad de experimentar, ajustar y descubrir el look que refleje tu esencia. Aquí definimos juntas el estilo, los colores y cada detalle, sin la presión del tiempo que tendrás el día de tu boda.",
    "bridal.trial.p4":
      "Será un encuentro lleno de diversión, risas y maquillaje, donde podrás verte, sentirte y reconocerte en la imagen que refleja tu esencia. Además, la prueba también nos permite descartar cualquier posible alergia o reacción a los productos, asegurando que todo sea seguro y perfecto para ti.",
    "bridal.trial.p5":
      "La prueba te regala tranquilidad y seguridad, porque sabrás que en tu gran día todo estará perfectamente cuidado.",
    "bridal.trial.p6":
      "Las pruebas se realizan aproximadamente de 3 a 6 meses antes de tu día de boda. Invertir en tu prueba nupcial es regalarte paz, confianza y la certeza de que tu maquillaje será tan inolvidable como tu vestido.",

    "bridal.weddingDay.subtitle": "Tu",
    "bridal.weddingDay.title": "Día de Boda",
    "bridal.weddingDay.p1":
      "Llegó el gran día, ese que soñaste y esperaste con tanta ilusión. Mi compromiso es que vivas cada instante con calma y alegría, sabiendo que tu maquillaje está en manos expertas y cuidadosas.",
    "bridal.weddingDay.p2":
      "En esta etapa no hay improvisaciones: todo lo que definimos en tu prueba nupcial cobra vida. Yo me encargaré de que cada detalle esté perfectamente alineado con tu esencia, para que al mirarte en el espejo veas reflejada la imagen que transmite tu belleza y tu historia.",
    "bridal.weddingDay.p3":
      "Y si no tuviste tu prueba nupcial, no te preocupes: tu maquillaje saldrá igualmente genial, porque mi experiencia y dedicación están enfocadas en resaltar lo mejor de ti y en adaptarme a tus necesidades en el momento.",
    "bridal.weddingDay.p4":
      "En este día tan especial no quiero ser \"un proveedor más\". Quiero ser tu compañera, una amiga que te calma, que está para ti y que te acompaña en cada instante de tu preparación.",
    "bridal.weddingDay.p5":
      "Mientras disfrutas rodeada de tus seres queridos, yo estaré allí para asegurar que tu look se mantenga impecable, fresco y radiante durante toda la jornada. Este momento no es solo maquillaje, es un ritual de confianza, tranquilidad y celebración.",
    "bridal.weddingDay.p6":
      "Tu día de boda merece que todo esté a la altura de tu sueño… y mi misión es que lo vivas con la certeza de que brillas con luz propia. ✨",
    "bridal.weddingDay.priceLabel": "Precios desde",
    "bridal.weddingDay.price": "DESDE $250",
    "bridal.weddingDay.cta": "Contáctame para solicitar un presupuesto personalizado",
    "bridal.weddingDay.note": "Para temporada alta, ten en cuenta que puede aplicar un gasto mínimo.",

    "bridal.cta.title": "¿Lista para Comenzar?",
    "bridal.cta.description": "Completa el formulario de contacto y cuéntame sobre tu día especial. Responderé en 24-48 horas para programar tu llamada de descubrimiento.",
    "bridal.cta.button": "Ir al Formulario de Contacto",

    // Services Page
    "services.hero.title": "Servicios Exclusivos",
    "services.hero.subtitle": "SERVICIOS DE MAQUILLAJE Y LISTA DE PRECIOS",
    "services.hero.description":
      "Bienvenida a mi guía de servicios exclusivos. Me especializo en realzar tu belleza natural para cada ocasión. Ya seas una futura novia buscando el maquillaje nupcial perfecto, una lección de maquillaje personalizada para elevar tus habilidades de maquillaje o estés buscando un look de maquillaje ocasional elegante y experto. Estoy aquí para crear un look personalizado que te hará sentir elevada y hermosa en tu propia piel. Me aseguraré de que te sientas segura y feliz sea cual sea la ocasión.",
    "services.hero.cta": "Reservar Ahora",

    "services.cards.lessons.title": "CLASES DE",
    "services.cards.lessons.accent": "MAQUILLAJE",
    "services.cards.lessons.subtitle": "CLASES 1:1 PERSONALIZADAS, CLASES GRUPALES Y MASTERCLASSES",
    "services.cards.lessons.description":
      "Me encanta enseñar a las clientas cómo crear un look de maquillaje diario que realce sus características y haga que aplicar su maquillaje sea simple pero duradero. Me apasiona hacerte sentir segura en tu propia piel y me encanta mostrarte habilidades y trucos que pueden hacer que aplicar el maquillaje sea más divertido y sin esfuerzo. Quiero que tengas las habilidades para sentir que puedes ser la mejor versión de ti misma. Mis lecciones son una combinación de hablar, escuchar, observar y hacer. Explicaré todo lo que hago en detalle, guiándote paso a paso.",

    "services.cards.bridal.title": "MAQUILLAJE",
    "services.cards.bridal.accent": "NUPCIAL",
    "services.cards.bridal.subtitle": "MAQUILLAJE ELEVADO, FRESCO Y PULIDO PARA LA NOVIA MODERNA",
    "services.cards.bridal.description":
      'Elegir la maquilladora "correcta" es una decisión importante. Has elegido el vestido perfecto, un fotógrafo increíble, pero para completar el look, una maquilladora profesional es esencial. Cada novia merece verse hermosa y segura en su día de boda. Me encanta crear looks naturales e impecables que acentúan la belleza natural de mis novias. Creo que el maquillaje debe ser personalizado para ti, tu tono y tipo de piel, visto en lugar de sentido en la piel, asegurar una sensación natural es muy importante para mí.',

    "services.cards.occasional.title": "MAQUILLAJE",
    "services.cards.occasional.accent": "OCASIONAL",
    "services.cards.occasional.subtitle": "MAQUILLAJE MODERNO Y FRESCO PARA ELEVAR CUALQUIER OCASIÓN ESPECIAL",
    "services.cards.occasional.description":
      "Maquillaje elegante y sin esfuerzo para esas ocasiones especiales en las que quieres verte extra especial y sentirte segura en tu propia piel. Podrás sentarte y relajarte el día con la confianza de que estás en mis capaces manos.",

    "services.cards.cta": "Saber Más",

    "services.booking.title": "Cómo Reservar",
    "services.booking.description": "Comenzar es simple. Sigue estos pasos para iniciar tu viaje.",
    "services.booking.step1.number": "01",
    "services.booking.step1.title": "Formulario de Contacto",
    "services.booking.step1.description":
      "Envíame un mensaje en mi formulario de contacto con toda la información posible sobre el servicio que te gustaría. Luego te enviaré mi lista de precios y disponibilidad para una llamada de descubrimiento.",
    "services.booking.step2.number": "02",
    "services.booking.step2.title": "Llamada de Descubrimiento",
    "services.booking.step2.description":
      "Se ofrece una llamada de descubrimiento a cada novia o clienta que busca reservar conmigo. Es la primera oportunidad para conocernos a un nivel más personal y hablar sobre tu boda, lección de maquillaje u ocasión. Responderé todas tus preguntas sobre cómo funciona mi servicio de maquillaje personalizado.",
    "services.booking.cta": "Lista de Precios",

    "services.testimonial.name": "Emily",
    "services.testimonial.quote":
      '"Eres tan talentosa Gabriela, y no puedo agradecerte lo suficiente por hacernos sentir a todas tan increíbles."',
    "services.testimonial.text":
      "Ni siquiera creo que pueda expresar con palabras lo mucho que significó para mí que hicieras nuestro maquillaje para la boda. Eres una persona tan hermosa, tranquila y amable con quien pasar tiempo. Eres tan talentosa Gabriela, y no puedo agradecerte lo suficiente por hacernos sentir a todas tan increíbles. Tanta gente dijo lo bonito que se veía el maquillaje en todas. Fuiste tan considerada y amable ayudando con todos los pequeños detalles, sentí que eras parte de la familia/fiesta. Todas te AMARON y comentaron lo maravillosa que habías sido. Gracias por ser parte de un momento tan especial e íntimo en nuestras vidas.",

    // Makeup Lessons Page
    "lessons.hero.subtitle": "¿TE SIENTES ABRUMADA CON EL MAQUILLAJE?",
    "lessons.hero.title": "DÉJAME ENSEÑARTE\nTODOS LOS SECRETOS",
    "lessons.hero.location": "CLASES DE MAQUILLAJE PERSONALIZADAS",
    "lessons.hero.city": "Ciudad de Panamá",

    "lessons.intro.subtitle": "PRESENTANDO TU",
    "lessons.intro.title": "CLASE DE MAQUILLAJE",
    "lessons.intro.description":
      "Ofrezco varias opciones diferentes de clases de maquillaje. ¿Preferirías tener una clase de maquillaje en persona, en la comodidad de tu hogar o virtualmente? ¿Te gustaría reunir a un grupo de amigas y organizar una masterclass de maquillaje para chicas? O te gustaría hacer una clase con tu hermana, mamá o mejor amiga. Hay muchas opciones diferentes para adaptarse a tus necesidades. Las clases virtuales son geniales si tienes poco tiempo o vives lejos. Las clases en persona son geniales si trabajas mejor viendo y sosteniendo productos y requieres un enfoque más profundo para tu clase.",

    "lessons.bespoke.title": "BIENVENIDA A MIS CLASES DE MAQUILLAJE PERSONALIZADAS",
    "lessons.bespoke.p1":
      "Una clase de maquillaje personalizada es perfecta para ti si encuentras que a menudo hacer tu maquillaje es un desafío o una tarea.",
    "lessons.bespoke.p2":
      "Me encanta enseñar a las clientas cómo crear un look de maquillaje diario que realce sus características y haga que aplicar su maquillaje sea simple pero duradero.",
    "lessons.bespoke.p3":
      "Me apasiona hacerte sentir segura en tu propia piel y me encanta mostrarte técnicas y trucos que pueden hacer que aplicar el maquillaje sea más divertido y sin esfuerzo. Quiero que tengas las habilidades para sentir que puedes ser la mejor versión de ti misma.",
    "lessons.bespoke.p4":
      "Mis clases son interactivas. Explicaré todo lo que hago en detalle, guiándote paso a paso y luego te ayudaré a hacer cada paso en ti misma.",
    "lessons.bespoke.cta1": "¿LISTA PARA ELEVAR",
    "lessons.bespoke.cta2": "tu rutina de maquillaje diaria?",

    "lessons.howItWorks.title": "CÓMO FUNCIONA",
    "lessons.howItWorks.step1.title": "CONTÁCTAME",
    "lessons.howItWorks.step1.description":
      "Envíame un mensaje en mi formulario de contacto con toda la información posible sobre en qué te gustaría enfocarte en tu clase de maquillaje.",
    "lessons.howItWorks.step2.title": "PERSONALIZA",
    "lessons.howItWorks.step2.description":
      "Una vez que reciba tu consulta, me pondré en contacto contigo con algunas preguntas sobre tu rutina actual y te preguntaré en qué te gustaría enfocarte en aprender durante tu clase. Te pediré que me envíes una foto de tu bolsa de maquillaje y te haré saber mi disponibilidad y la mejor clase que funcionará para lo que te gustaría aprender.",
    "lessons.howItWorks.step3.title": "APRENDE",
    "lessons.howItWorks.step3.description":
      "En tu clase habrá un poco de hablar, escuchar, observar y hacer. Explicaré todo lo que hago en detalle, guiándote paso a paso. Al final de la clase te enviaré una lista de los productos que usamos junto con una guía de los pasos clave y consejos que revisamos ese día. Esto te permite mirar atrás y consultarlo si necesitas un recordatorio.",

    "lessons.pricing.title": "PRECIOS",
    "lessons.pricing.oneOnOne.title": "CLASES 1:1",
    "lessons.pricing.oneOnOne.price": "$150",
    "lessons.pricing.oneOnOne.duration": "1.5 Horas",
    "lessons.pricing.masterclass.title": "MASTERCLASS",
    "lessons.pricing.masterclass.price": "$100 PP",
    "lessons.pricing.masterclass.duration": "2 Horas",
    "lessons.pricing.startingFrom": "DESDE",
    "lessons.pricing.included": "QUÉ INCLUYE",
    "lessons.pricing.cta": "CONSULTAR AHORA",

    "lessons.pricing.oneOnOne.item1":
      "Aprender la importancia de una rutina de cuidado de la piel y cómo afecta tu maquillaje.",
    "lessons.pricing.oneOnOne.item2": "Bases - fórmulas, aplicación y cómo hacer que tu producto dure",
    "lessons.pricing.oneOnOne.item3": "Productos en crema versus en polvo - cuándo usarlos y cómo funcionan juntos",
    "lessons.pricing.oneOnOne.item4":
      "Análisis de color - subtonos, corrección de color, corrector versus corrector y qué te favorece.",
    "lessons.pricing.oneOnOne.item5": "Formas de cara y ojos y cómo dónde aplicamos nuestro maquillaje y los efectos.",
    "lessons.pricing.oneOnOne.item6":
      "Preguntas - abierta a responder cualquier pregunta sobre tus preocupaciones de maquillaje",

    "lessons.pricing.masterclass.item1":
      "Aprenderás un look de maquillaje diario que se siente rápido y simple de aplicar.",
    "lessons.pricing.masterclass.item2":
      "Ayudarte a crear una colección cápsula de maquillaje específica para tus necesidades.",
    "lessons.pricing.masterclass.item3": "Entender diferentes formas de cara y poder identificar la tuya.",
    "lessons.pricing.masterclass.item4": "Discutir cualquier pregunta o preocupación que tengas sobre el maquillaje",
    "lessons.pricing.masterclass.item5":
      "Mis principales recomendaciones de productos para agregar a tu bolsa de maquillaje",

    "lessons.artist.subtitle": "TU ARTISTA",
    "lessons.artist.name": "GABRIELA ALVAREZ | MAQUILLADORA",
    "lessons.artist.p1":
      "Me apasiona el maquillaje, el cuidado de la piel y trabajar en el mundo de las bodas. Me enorgullezco de escuchar los requisitos de mis clientas. Nos tomaremos el tiempo para discutir tus preocupaciones de maquillaje y tu rutina actual. Después de trabajar en la industria de la belleza y el maquillaje durante los últimos 8 años, sé qué productos me encantan y lo más importante, qué funciona mejor. Quiero que te sientas segura en tu piel y que disfrutes poniéndote tu maquillaje.",
    "lessons.artist.p2":
      "También me encanta el buen cuidado de la piel. Creo que la clave para un maquillaje impecable comienza con una buena rutina de cuidado de la piel. Soy una verdadera adicta al cuidado de la piel, siempre investigando y probando nuevos productos para aprender cómo funcionarán con diferentes tipos de piel. Puedo proporcionar consejos y tips sobre cómo lograr la mejor base de piel para tu maquillaje.",
    "lessons.artist.p3":
      "Sobre todo, creo en crear experiencias de maquillaje divertidas y memorables que te dejen sintiéndote segura, feliz y tranquila.",
    "lessons.artist.signature": "Gabriela Alvarez",
    "lessons.artist.cta": "SABER MÁS",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const stored = localStorage.getItem("language") as Language
    if (stored && (stored === "en" || stored === "es")) {
      setLanguageState(stored)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
