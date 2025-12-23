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
      "Hello, I'm Gabriela. Since I discovered makeup, I understood it's not just about techniques or products, but about people and unique moments. I'm passionate about accompanying brides on their special day, quinceañeras celebrating an unforgettable milestone, and every woman who wants to feel confident, radiant and happy.\n\nI love creating fresh, natural and polished looks that highlight the best in you without losing your essence. For me, doing makeup is listening, connecting and caring for every detail so you enjoy the experience as much as the result.\n\nI believe in beauty with purpose. In the power of good conversation while I apply foundation, in the silences that say 'I trust you', and in the details that make that day unforgettable.\n\nFrom the first conversation to the final touch-up, I'm with you. Because more than makeup, what I seek is to create an experience that embraces you, empowers you and makes you smile.",
    "about.hero.signature.name": "Gabriela Álvarez",
    "about.hero.signature.title": "Makeup Artist & Educator",
    "about.hero.cta": "BOOK A DISCOVERY CALL",

    "about.journey.title1": "It all started",
    "about.journey.title2": "with my heart",
    "about.journey.title3": "telling me that I",
    "about.journey.title4": "wanted a change.",
    "about.journey.p1":
      "In 2016, when I was 15 years old, I created an online store to sell makeup brought from the United States, never imagining that decision would be the beginning of something much bigger. Surrounded by products, colors and techniques, I discovered a passion that transformed me. I started learning self-taught, practicing on my own face and on others, and later took courses to perfect my technique. My kit was basic, but my heart was full of desire to create art on every face.",
    "about.journey.p2":
      "Over time, I grew… and so did the doubts. Am I enough? Is this really worth it? The pandemic came and with it, a season of silence and abandonment. But in the midst of that darkness, I met Jesus. His love renewed my identity, my worth and my purpose. I understood that apart from Him I could do nothing… but near Him, everything was possible.",
    "about.journey.p3":
      "That's how I started my journey on social media. By grace, it grew. Brands came, collaborations, and a new way to show the world what God had done with me. But what brought me back to makeup was something deeper: an elderly lady, in a consultation, allowed me to do her makeup completely. Her face changed, not because of the makeup, but because of what she felt. She felt loved. And I… remembered again why I started.",
    "about.journey.p4":
      "Today I do makeup for brides and quinceañeras, because I understand what it means to be in those stages. To you, quinceañera, I choose you because I know what it's like to be 15 and feel you must change something about yourself to be beautiful, when the reality is you're already beautiful. And to you, bride, I understand you because I also lived that day. I did my own makeup at my wedding, and I know that what's most needed isn't perfection… it's peace.",
    "about.journey.p5":
      "My longing is that, when I touch your face, you feel God embracing you. That my brushes are gentle caresses of the Holy Spirit. That my voice reminds you that you're already beautiful. I don't want to be just your makeup artist. I want to be your companion, your friend, your refuge in moments of transition.",

    "about.quote.text":
      "I am passionate about making sure my brides are relaxed, calm and happy on their wedding morning so they can begin their big day looking and feeling their absolute best.",

    "about.expertise.title": "MY EXPERIENCE",
    "about.expertise.p1":
      "My journey in makeup has been deeply personal. Although much of my training has been self-taught, I can say with certainty that patience has been my best teacher. From a very young age I dedicated myself to studying, practicing and perfecting every technique, exploring colors, textures and styles with dedication and curiosity.",
    "about.expertise.p2":
      "Throughout the years, I have complemented my learning with professional training. In 2019 I obtained a certification with Only Masters, and that same year I had the privilege of participating in the only Danessa Myricks Masterclass held in Panama City—an experience that profoundly shaped my vision of makeup as art and as a tool for transformation.",
    "about.expertise.p3":
      "Today, every face I work on carries with it everything I've learned: technique, sensitivity and purpose.",

    "about.bespoke.title": "PURPOSE",
    "about.bespoke.p1":
      "My purpose goes beyond makeup. I pray that my hands be blessed, so you can see your face as the perfect canvas God created. That when my brushes pass over your skin you feel the gentle caresses of the Holy Spirit, and when I speak you hear God's peaceful voice.",
    "about.bespoke.p2":
      "I don't want to be just your makeup artist, I want to be your companion in moments of transition, that friend who makes you laugh, listens to you, calms you and defends you. I want to leave you beautiful, but beyond that I want to remind you that you already are.",
    "about.bespoke.verse.title": "In Praise of the Virtuous Woman",
    "about.bespoke.verse.reference": "Proverbs 31:10",
    "about.bespoke.verse.text":
      "Who can find a virtuous woman? For her worth is far above rubies.",

    "about.funFacts.subtitle": "BEHIND THE BRUSH",
    "about.funFacts.title": "FUN FACTS & FAVOURITES",
    "about.funFacts.intro":
      "When I'm not doing makeup, I love enjoying the simple things: being at home with my husband and our dogs, sharing a good meal, going for walks without rushing. Family life is my refuge, and quiet moments are my favorite way to recharge.",
    "about.funFacts.fact1":
      "Lately I've discovered a passion for tourism. I love discovering new places, but above all, savoring them. Gastronomic tours are my preferred way to connect with the culture of each place—because I believe food tells stories, brings people together, and reveals much more than just flavors.",
    "about.funFacts.fact2":
      "I also deeply enjoy fellowship with my church family. These are spaces that fill my soul, remind me of what matters, and connect me with the eternal.",
    "about.funFacts.fact3":
      "Fun fact: I absolutely love massages—they're my form of therapy. If you spot me on the street with my hand outstretched while my husband massages it, just leave me be: that's exactly where I want to be.",
    "about.funFacts.fact4":
      "I love creating calm environments at home. When I work, I like to light a candle and have fresh flowers nearby.",
    "about.funFacts.fact5": "Simple, well-lived life is my greatest luxury.",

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
    "lessons.pricing.oneOnOne.price": "$200",
    "lessons.pricing.oneOnOne.duration": "2:00h - 2:30h",
    "lessons.pricing.masterclass.title": "GROUP LESSONS",
    "lessons.pricing.masterclass.price": "$50 PP",
    "lessons.pricing.masterclass.duration": "2:00h - 3:00h",
    "lessons.pricing.masterclass.minParticipants": "Minimum 4 people, maximum 10",
    "lessons.pricing.startingFrom": "STARTING FROM",
    "lessons.pricing.cta": "ENQUIRE NOW",

    // 1:1 Lessons - Detailed sections
    "lessons.pricing.oneOnOne.forWhom.title": "Who is this for",
    "lessons.pricing.oneOnOne.forWhom.item1":
      "For those who want to learn makeup in a personalized way, with step-by-step guidance without feeling overwhelmed.",
    "lessons.pricing.oneOnOne.forWhom.item2":
      "For those looking to stop imitating tutorials and start understanding what works for them in real life.",
    "lessons.pricing.oneOnOne.forWhom.item3":
      "For makeup lovers who want to build security and confidence in what they apply, with the guidance of a professional.",

    "lessons.pricing.oneOnOne.includes.title": "What's included",
    "lessons.pricing.oneOnOne.includes.item1":
      "All materials needed to create a social makeup look during the class.",
    "lessons.pricing.oneOnOne.includes.item2":
      "Makeup products for you to practice and experiment without worrying about bringing anything.",
    "lessons.pricing.oneOnOne.includes.item3": "Personalized guidance according to your skin type, style and needs.",
    "lessons.pricing.oneOnOne.includes.item4": "Open space to resolve all your makeup questions.",

    "lessons.pricing.oneOnOne.willLearn.title": "What you'll learn",
    "lessons.pricing.oneOnOne.willLearn.item1": "Identify your skin type and how to prepare it correctly.",
    "lessons.pricing.oneOnOne.willLearn.item2": "Recognize your undertone and learn the basic principles of color theory.",
    "lessons.pricing.oneOnOne.willLearn.item3":
      "Discover your personal style and how to apply it to makeup that truly represents you.",
    "lessons.pricing.oneOnOne.willLearn.item4": "Foundation application and correction techniques adapted to your face.",
    "lessons.pricing.oneOnOne.willLearn.item5":
      "Visagism: understand your face shape and eyebrows to enhance your features.",
    "lessons.pricing.oneOnOne.willLearn.item6":
      "Differences between cream and powder products, and how to combine them correctly.",
    "lessons.pricing.oneOnOne.willLearn.item7": "Precise shadow application according to your eye shape.",
    "lessons.pricing.oneOnOne.willLearn.item8":
      "We'll explore different product formulas to find what works best for you.",

    "lessons.pricing.oneOnOne.duration.title": "Duration and format",
    "lessons.pricing.oneOnOne.duration.time": "2:00h – 2:30h maximum",
    "lessons.pricing.oneOnOne.duration.modality": "Individual format, with in-home class.",

    // Group Lessons - Detailed sections
    "lessons.pricing.masterclass.forWhom.title": "Who is this for",
    "lessons.pricing.masterclass.forWhom.item1":
      "For groups of friends who want to learn together in a fun and relaxed environment.",
    "lessons.pricing.masterclass.forWhom.item2":
      "For churches, youth groups or communities looking for an educational and entertaining activity.",
    "lessons.pricing.masterclass.forWhom.item3":
      "For those who prefer to learn in a group while maintaining personalized attention since it's not a very large group.",

    "lessons.pricing.masterclass.includes.title": "What's included",
    "lessons.pricing.masterclass.includes.item1":
      "All materials needed for each participant to practice during the class.",
    "lessons.pricing.masterclass.includes.item2":
      "Personalized skin diagnosis for each participant.",
    "lessons.pricing.masterclass.includes.item3":
      "Live practice: we'll do our makeup during class to apply what we learn.",
    "lessons.pricing.masterclass.includes.item4":
      "Close attention focusing on important details for each participant.",

    "lessons.pricing.masterclass.willLearn.title": "What you'll learn",
    "lessons.pricing.masterclass.willLearn.item1":
      "Daily makeup techniques that are quick and simple to apply.",
    "lessons.pricing.masterclass.willLearn.item2":
      "How to identify your skin type and basic preparation before makeup.",
    "lessons.pricing.masterclass.willLearn.item3":
      "Create a capsule makeup collection specific to your needs.",
    "lessons.pricing.masterclass.willLearn.item4":
      "Understand different face shapes and be able to identify your own.",
    "lessons.pricing.masterclass.willLearn.item5":
      "Essential product recommendations for your makeup bag.",

    "lessons.pricing.masterclass.duration.title": "Duration and format",
    "lessons.pricing.masterclass.duration.time": "2:00h – 3:00h maximum",
    "lessons.pricing.masterclass.duration.modality": "Group format (4-10 people), with in-home or virtual class.",

    // Workshops - Detailed sections
    "lessons.pricing.corporate.title": "WORKSHOPS",
    "lessons.pricing.corporate.price": "Price per group",
    "lessons.pricing.corporate.duration": "2:00h - 2:30h",

    "lessons.pricing.corporate.forWhom.title": "Who is this for",
    "lessons.pricing.corporate.forWhom.item1":
      "Companies, churches, schools, universities, work teams and professionals who want to project a fresh, confident and consistent image.",
    "lessons.pricing.corporate.forWhom.item2":
      "Ideal for internal training, wellness activities, special events or educational workshops.",

    "lessons.pricing.corporate.includes.title": "What's included",
    "lessons.pricing.corporate.includes.item1":
      "Interactive session adapted to the team's needs.",
    "lessons.pricing.corporate.includes.item2":
      "Materials and products for demonstrations during the workshop.",
    "lessons.pricing.corporate.includes.item3":
      "Guide with tips and personalized recommendations for each participant.",
    "lessons.pricing.corporate.includes.item4":
      "Post-workshop follow-up to resolve additional questions.",

    "lessons.pricing.corporate.willLearn.title": "What you'll learn",
    "lessons.pricing.corporate.willLearn.item1":
      "Quick skincare routines for daily work life.",
    "lessons.pricing.corporate.willLearn.item2":
      "Light and professional makeup techniques that convey confidence.",
    "lessons.pricing.corporate.willLearn.item3":
      "How to choose practical products for an office kit.",
    "lessons.pricing.corporate.willLearn.item4":
      "Personal image tips applied to makeup (colors, styles, presentation).",
    "lessons.pricing.corporate.willLearn.item5":
      "Tips to maintain a fresh look during long work days.",

    "lessons.pricing.corporate.duration.title": "Duration and format",
    "lessons.pricing.corporate.duration.time": "2:00h – 2:30h",
    "lessons.pricing.corporate.duration.modality": "In-person or virtual format, adapted to the company's facilities.",

    // Old masterclass items (deprecated but kept for compatibility)
    "lessons.pricing.masterclass.item1": "You'll learn an everyday makeup look that feels quick and simple to apply.",
    "lessons.pricing.masterclass.item2":
      "Helping you to create a capsule makeup collection that is specific to your needs.",
    "lessons.pricing.masterclass.item3": "Understanding different face shapes and being able to identify your own.",
    "lessons.pricing.masterclass.item4": "Discussing any questions or concerns you have about makeup",
    "lessons.pricing.masterclass.item5": "My top product recommendations to add to your makeup bag",

    "lessons.artist.subtitle": "YOUR ARTIST",
    "lessons.artist.name": "GABRIELA ALVAREZ | MAKEUP ARTIST",
    "lessons.artist.p1":
      "There's something special about makeup that goes beyond the visible. For me, it's a way to connect, to listen, to accompany. I'm 24 years old, and from a young age I discovered that the art of beautifying can also be a doorway for others to recognize themselves, value themselves, and see themselves as they truly are.",
    "lessons.artist.p2":
      "My faith is part of everything I do. I believe that beauty has purpose, and that every face tells a story that deserves to be treated with respect, care and joy. I love teaching, sharing what I know, and creating spaces where each person can discover their style, their identity and their voice.",
    "lessons.artist.p3":
      "More than techniques, I love creating experiences. Moments where makeup becomes a tool to celebrate what's already inside you.",
    "lessons.artist.p4":
      "I'm also passionate about good skincare. I firmly believe that the key to flawless makeup starts with a solid skincare routine. I'm always researching and testing new products to understand how they work with different skin types, and I love sharing these discoveries with you so you can achieve the best base for your makeup.",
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
      "Hola, soy Gabriela. Desde que descubrí el maquillaje entendí que no se trata solo de técnicas o productos, sino de personas y momentos únicos. Me apasiona acompañar a novias en su día especial, a quinceañeras que celebran una etapa inolvidable, y a cada mujer que desea sentirse segura, radiante y feliz.\n\nMe encanta crear looks frescos, naturales y pulidos, que resalten lo mejor de ti sin perder tu esencia. Para mí, maquillar es escuchar, conectar y cuidar cada detalle para que disfrutes la experiencia tanto como el resultado.\n\nCreo en la belleza con propósito. En el poder de una buena conversación mientras aplico base, en los silencios que dicen 'confío en ti', y en los detalles que hacen que ese día sea inolvidable.\n\nDesde la primera charla hasta el último retoque, estoy contigo. Porque más que maquillaje, lo que busco es crear una experiencia que te abrace, te empodere y te haga sonreír.",
    "about.hero.signature.name": "Gabriela Álvarez",
    "about.hero.signature.title": "Maquilladora & Educadora",
    "about.hero.cta": "RESERVA UNA LLAMADA DE DESCUBRIMIENTO",

    "about.journey.title1": "Todo comenzó",
    "about.journey.title2": "con mi corazón",
    "about.journey.title3": "diciéndome que",
    "about.journey.title4": "quería un cambio.",
    "about.journey.p1":
      "En 2016, cuando tenía 15 años, creé una tienda virtual para vender maquillaje traído de Estados Unidos, sin imaginar que esa decisión sería el inicio de algo mucho más grande. Rodeada de productos, colores y técnicas, descubrí una pasión que me transformó. Empecé a aprender de forma autodidacta, practicando en mi rostro y en el de otras personas, y más adelante tomé cursos para perfeccionar mi técnica. Mi kit era básico, pero mi corazón estaba lleno de ganas de crear arte en cada rostro.",
    "about.journey.p2":
      "Con el tiempo, crecí… y también crecieron las dudas. ¿Seré suficiente? ¿Esto realmente vale la pena? La pandemia llegó y con ella, una etapa de silencio y abandono. Pero en medio de esa oscuridad, conocí a Jesús. Su amor renovó mi identidad, mi valor y mi propósito. Comprendí que lejos de Él no podía hacer nada… pero cerca, todo era posible.",
    "about.journey.p3":
      "Así inicié mi camino en redes sociales. Por gracia, crecieron. Llegaron marcas, colaboraciones, y una nueva forma de mostrarle al mundo lo que Dios había hecho conmigo. Pero lo que me devolvió al maquillaje fue algo más profundo: una señora mayor, en una asesoría, me permitió maquillarla por completo. Su rostro cambió, no por el maquillaje, sino por lo que sintió. Se sintió amada. Y yo… volví a recordar por qué empecé.",
    "about.journey.p4":
      "Hoy maquillo novias y quinceañeras, porque entiendo lo que significa estar en esas etapas. A ti, quinceañera, te elijo porque sé lo que es tener 15 años y sentir que debes cambiar algo de ti para ser bella, cuando la realidad es que ya eres bella. Y a ti, novia, te entiendo porque yo también viví ese día. Me automaquillé en mi boda, y sé que lo que más se necesita no es perfección… es paz.",
    "about.journey.p5":
      "Mi anhelo es que, al tocar tu rostro, sientas que Dios te abraza. Que mis brochas sean suaves caricias del Espíritu Santo. Que mi voz te recuerde que ya eres hermosa. No quiero ser solo tu maquillista. Quiero ser tu compañera, tu amiga, tu refugio en momentos de transición.",

    "about.quote.text":
      "Me apasiona asegurarme de que mis novias estén relajadas, tranquilas y felices en la mañana de su boda para que puedan comenzar su gran día viéndose y sintiéndose absolutamente lo mejor.",

    "about.expertise.title": "MI EXPERIENCIA",
    "about.expertise.p1":
      "Mi camino en el maquillaje ha sido profundamente personal. Aunque gran parte de mi formación ha sido autodidacta, puedo decir con certeza que la paciencia ha sido mi mejor maestra. Desde muy joven me dediqué a estudiar, practicar y perfeccionar cada técnica, explorando colores, texturas y estilos con dedicación y curiosidad.",
    "about.expertise.p2":
      "A lo largo de los años, he complementado mi aprendizaje con formaciones profesionales. En 2019 obtuve una certificación con Only Masters, y ese mismo año tuve el privilegio de participar en el único Masterclass de Danessa Myricks realizado en Ciudad de Panamá—una experiencia que marcó profundamente mi visión del maquillaje como arte y como herramienta de transformación.",
    "about.expertise.p3":
      "Hoy, cada rostro que maquillo lleva consigo todo lo que he aprendido: técnica, sensibilidad y propósito.",

    "about.bespoke.title": "PROPÓSITO",
    "about.bespoke.p1":
      "Mi propósito va más allá del maquillaje. Oro para que mis manos sean bendecidas, para que veas tu rostro como el lienzo perfecto que Dios creó. Que al pasar mis brochas sientas las dulces caricias del Espíritu Santo y que cuando hable escuches la voz apacible de Dios.",
    "about.bespoke.p2":
      "No quiero ser solo tu maquillista, quiero ser tu compañera en momentos de transición, esa amiga que te hace reír, te escucha, te calma y te defiende. Quiero dejarte hermosa, pero más allá de eso quiero recordarte que ya lo eres.",
    "about.bespoke.verse.title": "Elogio de la mujer virtuosa",
    "about.bespoke.verse.reference": "Proverbios 31:10",
    "about.bespoke.verse.text":
      "Mujer virtuosa, ¿quién la hallará? Porque su estima sobrepasa largamente a la de las piedras preciosas.",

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
    "lessons.pricing.oneOnOne.price": "$200",
    "lessons.pricing.oneOnOne.duration": "2:00h - 2:30h",
    "lessons.pricing.masterclass.title": "LECCIONES GRUPALES",
    "lessons.pricing.masterclass.price": "$50 PP",
    "lessons.pricing.masterclass.duration": "2:00h - 3:00h",
    "lessons.pricing.masterclass.minParticipants": "Mínimo 4 personas, máximo 10",
    "lessons.pricing.startingFrom": "DESDE",
    "lessons.pricing.cta": "CONSULTAR AHORA",

    // Clases 1:1 - Secciones detalladas
    "lessons.pricing.oneOnOne.forWhom.title": "Para quién está dirigido",
    "lessons.pricing.oneOnOne.forWhom.item1":
      "Para quienes quieren aprender maquillaje de manera personalizada, con acompañamiento paso a paso y sin sentirse abrumadas.",
    "lessons.pricing.oneOnOne.forWhom.item2":
      "Para quienes buscan dejar de imitar tutoriales y empezar a entender qué les funciona a ellas en la vida real.",
    "lessons.pricing.oneOnOne.forWhom.item3":
      "Para amantes del maquillaje que quieren construir seguridad y confianza en lo que aplican, con la guía de una profesional.",

    "lessons.pricing.oneOnOne.includes.title": "Qué incluye",
    "lessons.pricing.oneOnOne.includes.item1":
      "Todos los materiales necesarios para realizar un maquillaje social durante la clase.",
    "lessons.pricing.oneOnOne.includes.item2":
      "Productos de maquillaje para que practiques y experimentes sin preocuparte por traer nada.",
    "lessons.pricing.oneOnOne.includes.item3": "Guía personalizada según tu tipo de piel, estilo y necesidades.",
    "lessons.pricing.oneOnOne.includes.item4": "Espacio abierto para resolver todas tus dudas de maquillaje.",

    "lessons.pricing.oneOnOne.willLearn.title": "Qué aprenderás",
    "lessons.pricing.oneOnOne.willLearn.item1":
      "Identificar el tipo de piel y cómo prepararla correctamente.",
    "lessons.pricing.oneOnOne.willLearn.item2":
      "Reconocer tu subtono y aprender los principios básicos de colorimetría.",
    "lessons.pricing.oneOnOne.willLearn.item3":
      "Descubrir tu estilo personal y cómo aplicarlo al maquillaje que realmente te representa.",
    "lessons.pricing.oneOnOne.willLearn.item4":
      "Aplicación de base y técnicas de corrección adaptadas a tu rostro.",
    "lessons.pricing.oneOnOne.willLearn.item5":
      "Visagismo: entender la forma de tu rostro y cejas para resaltar tus facciones.",
    "lessons.pricing.oneOnOne.willLearn.item6":
      "Diferencias entre productos en crema y en polvo, y cómo combinarlos correctamente.",
    "lessons.pricing.oneOnOne.willLearn.item7": "Aplicación precisa de sombras según la forma de tus ojos.",
    "lessons.pricing.oneOnOne.willLearn.item8":
      "Exploraremos fórmulas de distintos productos para encontrar lo que mejor se adapta a ti.",

    "lessons.pricing.oneOnOne.duration.title": "Duración y modalidad",
    "lessons.pricing.oneOnOne.duration.time": "2:00h – 2:30h máximo",
    "lessons.pricing.oneOnOne.duration.modality": "Modalidad individual, con clase a domicilio.",

    // Lecciones Grupales - Secciones detalladas
    "lessons.pricing.masterclass.forWhom.title": "Para quién está dirigido",
    "lessons.pricing.masterclass.forWhom.item1":
      "Para grupos de amigas que quieren aprender juntas en un ambiente divertido y relajado.",
    "lessons.pricing.masterclass.forWhom.item2":
      "Para iglesias, grupos juveniles o comunidades que buscan una actividad educativa y entretenida.",
    "lessons.pricing.masterclass.forWhom.item3":
      "Para quienes prefieren aprender en grupo pero manteniendo atención personalizada al no ser un grupo tan grande.",

    "lessons.pricing.masterclass.includes.title": "Qué incluye",
    "lessons.pricing.masterclass.includes.item1":
      "Todos los materiales necesarios para que cada participante practique durante la clase.",
    "lessons.pricing.masterclass.includes.item2":
      "Diagnóstico de piel personalizado para cada participante.",
    "lessons.pricing.masterclass.includes.item3":
      "Práctica en vivo: nos maquillaremos durante la clase para aplicar lo aprendido.",
    "lessons.pricing.masterclass.includes.item4":
      "Atención cercana enfocándome en ciertos detalles importantes para cada participante.",

    "lessons.pricing.masterclass.willLearn.title": "Qué aprenderás",
    "lessons.pricing.masterclass.willLearn.item1":
      "Técnicas de maquillaje diario que sean rápidas y simples de aplicar.",
    "lessons.pricing.masterclass.willLearn.item2":
      "Cómo identificar tu tipo de piel y preparación básica antes del maquillaje.",
    "lessons.pricing.masterclass.willLearn.item3":
      "Crear una colección cápsula de maquillaje específica para tus necesidades.",
    "lessons.pricing.masterclass.willLearn.item4":
      "Entender diferentes formas de cara y poder identificar la tuya.",
    "lessons.pricing.masterclass.willLearn.item5":
      "Recomendaciones de productos esenciales para tu bolsa de maquillaje.",

    "lessons.pricing.masterclass.duration.title": "Duración y modalidad",
    "lessons.pricing.masterclass.duration.time": "2:00h – 3:00h máximo",
    "lessons.pricing.masterclass.duration.modality": "Modalidad grupal (4-10 personas), con clase a domicilio o virtual.",

    // Talleres - Secciones detalladas
    "lessons.pricing.corporate.title": "TALLERES",
    "lessons.pricing.corporate.price": "Precio según grupo",
    "lessons.pricing.corporate.duration": "2:00h - 2:30h",

    "lessons.pricing.corporate.forWhom.title": "Para quién está dirigido",
    "lessons.pricing.corporate.forWhom.item1":
      "Empresas, iglesias, escuelas, universidades, equipos de trabajo y profesionales que desean proyectar una imagen fresca, segura y coherente.",
    "lessons.pricing.corporate.forWhom.item2":
      "Ideal para capacitaciones internas, actividades de bienestar, eventos especiales o talleres educativos.",

    "lessons.pricing.corporate.includes.title": "Qué incluye",
    "lessons.pricing.corporate.includes.item1":
      "Sesión interactiva adaptada a las necesidades del equipo.",
    "lessons.pricing.corporate.includes.item2":
      "Materiales y productos para demostraciones durante el taller.",
    "lessons.pricing.corporate.includes.item3":
      "Guía de tips y recomendaciones personalizadas para cada participante.",
    "lessons.pricing.corporate.includes.item4":
      "Seguimiento post-taller para resolver dudas adicionales.",

    "lessons.pricing.corporate.willLearn.title": "Qué aprenderás",
    "lessons.pricing.corporate.willLearn.item1":
      "Rutinas rápidas de cuidado de la piel para el día a día laboral.",
    "lessons.pricing.corporate.willLearn.item2":
      "Técnicas de maquillaje ligero y profesional que transmiten confianza.",
    "lessons.pricing.corporate.willLearn.item3":
      "Cómo elegir productos prácticos para un kit de oficina.",
    "lessons.pricing.corporate.willLearn.item4":
      "Tips de imagen personal aplicados al maquillaje (colores, estilos, presentación).",
    "lessons.pricing.corporate.willLearn.item5":
      "Consejos para mantener un look fresco en jornadas largas.",

    "lessons.pricing.corporate.duration.title": "Duración y modalidad",
    "lessons.pricing.corporate.duration.time": "2:00h – 2:30h",
    "lessons.pricing.corporate.duration.modality": "Modalidad presencial o virtual, adaptada a las instalaciones de la empresa.",

    // Old masterclass items (deprecated but kept for compatibility)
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
      "Hay algo especial en el maquillaje que va más allá de lo visible. Para mí, es una forma de conectar, de escuchar, de acompañar. Tengo 24 años, y desde muy joven descubrí que el arte de embellecer también puede ser una puerta para que otras personas se reconozcan, se valoren y se vean como son.",
    "lessons.artist.p2":
      "Mi fe es parte de todo lo que hago. Creo que la belleza tiene propósito, y que cada rostro cuenta una historia que merece ser tratada con respeto, cuidado y alegría. Me encanta enseñar, compartir lo que sé, y crear espacios donde cada persona pueda descubrir su estilo, su identidad y su voz.",
    "lessons.artist.p3":
      "Más que técnicas, me gusta crear experiencias. Momentos donde el maquillaje se convierte en una herramienta para celebrar lo que ya está dentro de ti.",
    "lessons.artist.p4":
      "También soy una apasionada del buen cuidado de la piel. Creo firmemente que la clave para un maquillaje impecable comienza con una rutina de skincare sólida. Siempre estoy investigando y probando nuevos productos para entender cómo funcionan con diferentes tipos de piel, y me encanta compartir estos descubrimientos contigo para que puedas lograr la mejor base para tu maquillaje.",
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
