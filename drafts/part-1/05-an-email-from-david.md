---
title: "An Email From David"
chapter: 5
part: 1
status: draft
date: 2026-02-14
word_count: ~4,800
timeline: July 2026
pov: Joris (first person, present tense)
voices: [NARRATOR, JORIS, DAVID, ANNA, PACO]
---

# Chapter 5: An Email From David

[NARRATOR] The email has been sitting in my inbox for twenty-three days. I know this because I've been counting—the same way I count heads at The Dock, the same way I count the seconds it takes to approve a pull request, the same way I count everything now, as if putting numbers on things will keep them from dissolving.

[NARRATOR] Subject: "Quick question."

[NARRATOR] It arrived on a Tuesday. They always arrive on a Tuesday—the layoff emails, the bad-news emails, the emails that change the shape of your week. Something about Tuesdays. Monday is too raw, Wednesday too far in, Friday too obvious. Tuesday is the day HR schedules the calendar invite titled "Your Conversation," the day your badge stops working, the day your friend sends you two words that contain an entire catastrophe.

[NARRATOR] Quick question. As if David has ever, in fifteen years of friendship, had a quick question about anything. David is the person who once spent forty-five minutes at a bar in Leuven explaining why PostgreSQL's MVCC implementation was philosophically more interesting than MySQL's locking model. David doesn't do quick. David does thorough, exhaustive, well-considered. David documents his arguments the way he documents his code: with comments that explain the *why*, not just the *what*.

[NARRATOR] I open the email for the fourth time. I've opened it before—twice in the first week, once more around day fifteen—and each time I've read it through, felt the weight settle, and closed it without replying. Not because I don't care. Because I care too much and don't know what caring looks like in text.

---

[NARRATOR] *Hey Joris,*

*Hope Barcelona is still treating you well. How's the boat? Did you ever fix that alternator issue?*

*So, bit of news. The team got restructured last month. Well—"restructured" is the word they used. What actually happened is they cut the backend team from eight to two, brought in an AI orchestration layer, and kept Pieter and a junior to manage the agents. The rest of us got packages. Three months' severance, which sounds generous until you do the math on a mortgage and two kids and a car payment and everything else that assumed a salary would keep arriving.*

*I'm fine. Honestly. It's been a few weeks and I'm starting to see it as an opportunity. (That's what LinkedIn tells me to say, anyway. "Excited for new opportunities!" Mate, I'm terrified.)*

*Anyway—no big deal, just wanted to let you know. If you hear of anything, remote backend stuff, I'm looking. But no rush. Really.*

*How's the coworking? Still counting heads?*

*David*

---

[NARRATOR] The email is 173 words long. I know because I counted. It contains exactly one honest sentence—*Mate, I'm terrified*—buried inside a parenthetical, wrapped in irony, attributed to LinkedIn rather than himself. The rest is armor. The alternator question, the "no big deal," the "really" at the end, italicized in my mind even though he didn't italicize it. Every casual word is load-bearing, holding up the fiction that this is a minor development in an otherwise stable life.

[NARRATOR] I know David. I've known him since we were twenty, sitting next to each other in a distributed systems lecture at KU Leuven that neither of us fully understood but both of us pretended to. He was the one who got the internship at a fintech in Ghent while I was still sending CVs into the void. He was the one who bought a house at twenty-eight, married Sofie at thirty, had Lukas at thirty-one and Mila at thirty-three. He was the one who did everything in the right order, the way the world told you to, and I was the one who bought a boat and sailed to Barcelona and told myself it was freedom when really it was just a different kind of fear.

[NARRATOR] David at Systex. Twelve years. Senior backend engineer, then lead, then "principal"—a title that sounded important and meant he was too expensive to promote further but too valuable to let go. His team maintained the payment processing pipeline for half of Belgium's municipal governments. Millions of transactions a day, boring and critical, the kind of infrastructure nobody thinks about until it breaks.

[NARRATOR] And now an AI orchestration layer and two people do what eight people used to do, and David is at home in Mechelen writing LinkedIn posts about being "open to work" with the green banner around his profile photo that everyone recognizes as the modern scarlet letter.

---

[NARRATOR] I reply on day twenty-three. A Thursday evening, the boat rocking gently in a summer swell, the marina sounds softened by heat. I've been staring at the cursor for twenty minutes, deleting and retyping, trying to find the words that exist between "that sucks" and "you'll be fine"—the words that acknowledge the devastation without confirming the fear.

[NARRATOR] What I want to write: *David, I'm sorry. I'm sorry and I'm scared because if they can cut you—you, who built that entire pipeline, who knew every edge case, who once debugged a race condition at 3 AM on Christmas Eve because municipalities needed their payment batches—if they can cut you, then what the hell am I doing approving AI-generated PRs for €800 a day and pretending it's a career?*

[NARRATOR] What I write:

---

[NARRATOR] *David,*

*Shit. I'm sorry. I should have replied sooner—I've been meaning to, I just didn't know what to say. Still don't, honestly.*

*The alternator's fixed. Karim sorted it. The boat's fine. Everything's fine, which is a weird thing to say when everything clearly isn't.*

*Can we talk? Like, actually talk—not email. Call me whenever. I mean it.*

*Joris*

---

[NARRATOR] I send it before I can delete it again. The "whoosh" sound of the outgoing email is absurdly cheerful, a little digital trumpet announcing that I have finally, after twenty-three days of cowardice, managed to say almost nothing.

[NARRATOR] He calls eleven minutes later. I'm on the foredeck, feet hanging over the bow, watching the water turn the color of old wine in the last of the light. The phone buzzes against the teak and his name appears and my chest does something it hasn't done in a while—a contraction, not pain exactly, more like a muscle remembering it exists.

[JORIS:nervous] "David."

[DAVID:attempting-casual] "Verbeke. How's the Mediterranean treating you?"

[JORIS:careful] "Flat and warm. How are you?"

[DAVID:performing] "Good, good. I mean—you know. You read the email. But yeah, I'm good."

[NARRATOR] There's a pause. Not the comfortable kind, the kind that forms between old friends who know silence is a language too. This is the other kind—the kind where someone is deciding whether to keep performing or to let the mask slip.

[DAVID:honest] "I'm not good."

[JORIS:gentle] "I know."

[DAVID:strained] "The stupid thing is, I saw it coming. Not the specifics—I didn't know it would be our team, not yet—but the general direction. The agents were handling more and more of the pipeline monitoring. The incident response stuff that used to be my bread and butter—half of it was automated by March. I kept telling myself we were safe because municipal payment infrastructure is too critical to hand to AI. Too many regulations. Too many edge cases."

[JORIS:quiet] "Too many edge cases."

[DAVID:bitter] "Turns out edge cases are exactly what the models are good at now. You give them the regulatory framework, the test suite, the historical incident logs, and they learn the patterns faster than any of us ever did. Pieter showed me a demo in April—the agent resolved a payment routing conflict in twelve seconds that would have taken me an hour to diagnose. An hour of expertise, twelve years of context, twelve seconds."

[NARRATOR] I hear him breathe. In the background, a door closes—Sofie, maybe, or one of the kids coming in from the garden. The sounds of a house, a life organized around permanence, around the assumption that next month would look like this month.

[JORIS:careful] "How's Sofie taking it?"

[DAVID:measured] "She's... supportive. She's doing the supportive thing. Making lists, looking at budgets, being practical. Which is exactly what I need and also exactly what makes me want to scream, because I don't want to be practical yet. I want to be angry for five minutes without someone handing me a spreadsheet."

[JORIS:understanding] "Yeah."

[DAVID:unraveling] "And the kids don't know. I mean, Lukas is five—he doesn't know what a job is. But he asked why I was home on a Wednesday and I said 'holiday' and he looked at me like he knew I was lying. Five years old and he's already better at reading bullshit than most of my former managers."

[NARRATOR] He laughs. It's the laugh I recognize from nights in Leuven, from the bar after exams, from the wedding where he danced so badly that Sofie pretended not to know him. But there's something underneath it now, something corroded, like a cable that looks fine on the outside but the copper inside has turned green.

[JORIS:direct] "What's the severance situation?"

[DAVID:factual] "Three months at full salary. Which runs out in September. I've got savings—we're not in trouble yet. But the mortgage is €1,400 a month, plus the car, plus the crèche for Mila, plus everything else. Six months, maybe eight, before it gets uncomfortable. A year before it gets scary."

[JORIS:thinking] "And the market?"

[DAVID:dark] "The market." He says it like the name of a place he's visited and didn't like. "I've sent forty-two applications in three weeks. Three responses. Two automated rejections—and I'm pretty sure the rejection emails were written by AI, which is a special kind of irony. One phone screen with a startup in Antwerp that wanted a 'senior engineer comfortable working alongside AI agents.' I asked what that meant. They said I'd be reviewing AI-generated code and providing 'human oversight.' Eight hours a day of approving pull requests. Sound familiar?"

[NARRATOR] It sounds exactly familiar. It sounds like my job. It sounds like the job I do for €800 a day and hate myself for, the job that takes forty-two seconds and pays for eight hours, the job that is a lie I tell the market and the market tells me back and neither of us mentions it.

[JORIS:honest] "It sounds like what I do."

[DAVID:sharp] "Yeah. Except they were offering €55K. For a senior with twelve years' experience. Because the market knows that 'human oversight' is a transitional role. They're not hiring me to do a job. They're hiring me to be the warm body in the room while the AI does the work, so that when the regulator asks 'is there human supervision?' they can say yes. And in two years, when the regulator stops asking, the warm body gets cut too."

[NARRATOR] Silence. The marina is quiet now, the way it gets in the last hour before dark—the daytime sounds wound down, the nighttime sounds not yet started, a gap where you can hear the water against the hull and nothing else.

[DAVID:vulnerable] "Can I tell you something stupid?"

[JORIS:open] "Always."

[DAVID:ashamed] "The worst part isn't the money. Or the job search. Or any of the practical stuff. The worst part is that I checked my pull request history on the last day. Twelve years, Joris. 4,847 pull requests. I merged 4,847 pull requests at that company. I built the payment reconciliation engine from scratch. I migrated the entire stack from Java 8 to 17 without a single production incident. I was there at 3 AM on Christmas Eve, twice, because batch processing failed and municipalities needed their numbers. And on my last day, I had to hand in my laptop and my badge and walk through a lobby full of people who didn't look up."

[NARRATOR] His voice catches. Not a break—David wouldn't break, not on the phone, not where I can hear it—but a catch, a hitch, a tiny derailment that he corrects immediately, like a driver who hit a pothole and kept going.

[DAVID:recovering] "Sorry. That's—I'm fine. Really."

[JORIS:firm] "Stop saying you're fine."

[DAVID:quiet] "Okay."

[JORIS:honest] "And stop saying sorry."

[DAVID:small-laugh] "Old habits."

[NARRATOR] We talk for another forty minutes. It gets easier as it goes—not better, but easier, the way a cramp eases when you stop fighting it and let the muscle do what it's going to do. David tells me about the severance negotiation, the exit interview conducted by a woman from HR he'd never met, the LinkedIn messages from recruiters who clearly hadn't read his profile and were spamming keywords. He tells me about the first Monday when he didn't have anywhere to go—how he got dressed anyway, out of habit, and sat in the kitchen until Sofie asked him what he was doing, and he said "I don't know" and meant it completely.

[NARRATOR] I tell him about The Dock. About the head count dropping, about Tomás and his portfolio, about Lena leaving without saying goodbye, about Anna's terrace toast. I tell him more than I've told anyone, because David is the one person I don't have to perform for—or he was, until today, when the performance has shifted, when I'm the one with a job and he's the one without, and the inequality of it makes every word I say sound like it's coming from the wrong side of a wall.

[DAVID:curious] "Do you think about it? That it could happen to you?"

[NARRATOR] The question I've been waiting for. The question underneath every question. I look out at the marina—the masts against the sky, the lights of the W Hotel reflected on the water, the boats rocking in their berths like sleeping animals.

[JORIS:truthful] "Every day."

[DAVID:relieved] "Good. I mean—not good. But good that you're thinking about it. Most people I talk to still think it's someone else's problem. My brother-in-law told me I should 'learn AI' like it's a language course. Like I can just Duolingo my way into job security."

[JORIS:dry] "What language is it? Python with extra guilt?"

[DAVID:genuine-laugh] "Something like that."

[NARRATOR] The laugh is real this time. Small and tired, but real.

[DAVID:serious] "Joris."

[JORIS:listening] "Yeah?"

[DAVID:honest] "Thanks for calling. Or—thanks for letting me call. I know the email was... I know it took you a while to respond. That's okay. I get it. I wouldn't have known what to say either."

[JORIS:guilty] "I should have called sooner."

[DAVID:forgiving] "You called. That's enough."

[NARRATOR] It isn't enough. We both know it isn't enough. But it's what we have, and David has always been better than me at accepting what's available rather than mourning what should be. It's what made him a good engineer—he worked with the system he had, not the one he wanted. It's what made him a good friend. It's what's going to make the next six months unbearable for him, because the system he has now is broken and accepting it means accepting something that shouldn't be accepted.

[DAVID:tired] "I should go. Bedtime stories. Lukas is on his third reading of *Where the Wild Things Are*. He's doing the roaring himself now. It's... yeah."

[JORIS:warm] "Give him a roar from me."

[DAVID:soft] "I will. Hey—if you hear of anything. Doesn't have to be perfect. Just... something."

[JORIS:promising] "I'll look. I promise."

[DAVID:last] "Thanks, Verbeke. Take care of the boat."

[JORIS:last] "Take care of yourself, David."

[NARRATOR] The line goes dead. I keep the phone against my ear for a few seconds longer, listening to nothing, the way you hold a book open after you've finished the last page.

---

[NARRATOR] The marina at night. No wind. The water in the harbor is black and still, reflecting the dock lights in long, wavering columns. Someone on a boat three berths down is playing music—something Spanish, a guitar, quiet enough to be part of the air. The halyards have stopped clanking. Even the seagulls are done.

[NARRATOR] I sit in the cockpit and I don't open my laptop and I don't check the PR queue and I don't count anything. I just sit. The teak is warm from the day's sun, releasing its heat slowly, the way the city releases its heat in summer—gradually, reluctantly, as if the warmth is something it earned and doesn't want to give back.

[NARRATOR] David. Four thousand eight hundred forty-seven pull requests. A number he shouldn't know but does, because when the scaffolding of your professional life is removed, you start inventorying what was on it. Every PR a decision, a judgment, a tiny act of expertise applied to a specific problem. Multiply by twelve years and you get a career. Divide by an AI agent and you get twelve seconds.

[NARRATOR] I think about his voice on the phone. The way it went tight when he mentioned the lobby, the people who didn't look up. I've seen that—the post-layoff walk, the peculiar loneliness of passing through a space that was yours an hour ago and isn't anymore. Your mug is still in the kitchen. Your plant is still on the desk. But you're a visitor now, a ghost with a cardboard box, and the people who remain are performing the difficult act of being normal while someone else's world ends three meters away.

[NARRATOR] They don't look up because looking up means acknowledging it, and acknowledging it means admitting it could be them, and admitting it could be them means thinking about their mortgage, their kids, their plans, the entire architecture of a life built on the assumption of continued employment. So they keep their eyes on their screens and they type a little louder and they wait for the elevator doors to close and then they exhale and go back to whatever they were doing, which is probably approving AI-generated code in forty-two seconds and trying not to think about it.

[NARRATOR] I know because I've done it. Not the walking—the not looking up. Every time someone left The Dock, I noted the absence and adjusted my count and moved on. Ravi. Lena. The others whose names I'm already forgetting, which is its own kind of cruelty—to be a number in someone else's margin, a tick mark in a notebook that measures the thinning.

[NARRATOR] But David is not a number. David is the person who drove three hours to help me move my stuff to Antwerp when I was twenty-two and my girlfriend had kicked me out. David is the person who called me an idiot for buying a boat and then spent a weekend helping me install the solar panels. David is the person who sent me a photo of Lukas's first steps with the caption "He walks better than I code" and I saved it because it was the most David thing anyone has ever said.

[NARRATOR] David is not supposed to get cut. David is the infrastructure. David is the 3 AM Christmas Eve guy, the one who keeps the lights on, the one whose competence is so quiet and so total that you forget he's there until he isn't. That's the cruelest part of all this—the people who are most replaceable are the ones who made their work look easy. The ones who built systems so clean and well-documented that an AI can read them and understand them and replicate them. David's excellence was his vulnerability. He made the job look simple enough for a machine to do it.

[NARRATOR] And if David can be cut—David, with his twelve years and his 4,847 pull requests and his deep, structural knowledge of systems that process millions of euros a day—then the obvious corollary is one I've been avoiding for months, turning away from it the way you turn away from a light that's too bright, knowing it's there but refusing to look directly at it.

[NARRATOR] If David can be cut, I can be cut.

[NARRATOR] If David can be cut, everyone can be cut.

[NARRATOR] I look at the marina. The boats in their berths, the masts against the sky, the gentle geometry of ropes and rigging and fiberglass. Fifty, sixty boats in this section alone. Some owned by weekend sailors, some by charter companies, some by people like Ingrid and Lars who live aboard and have built a life around the water. Each one a small world, a set of decisions, a bet on a certain kind of future.

[NARRATOR] My bet was this: that if I kept my expenses low and my skills sharp and my life mobile, I could outrun whatever was coming. That the boat was not just a home but a strategy—a way to stay light, to stay free, to be ready to move when the ground shifted. I told myself I was smart. Optimized. One step ahead.

[NARRATOR] But David was smart too. David was competent and experienced and careful and he still got cut, because the thing that's coming doesn't distinguish between the smart and the stupid, the prepared and the unprepared, the people on boats and the people in houses. It's a wave, and waves don't care about your strategy. They just rise.

[NARRATOR] The guitar from three berths down has stopped. The marina is silent now, truly silent, the way the sea is silent when the wind dies completely—not peaceful but held, suspended, waiting for whatever comes next.

[NARRATOR] I go below. Brush my teeth. Climb into the V-berth. Open the notebook.

[NARRATOR] Today's number at The Dock: seventeen. Down one from the day before. I write it in the margin, the pen pressing hard enough to dent the next page.

[NARRATOR] Then, underneath, for the first time, I write a different number. Not a head count. A calculation.

[NARRATOR] Eight months of savings at current burn rate. Fourteen months if I cut everything non-essential. Twenty if I give up the marina berth and anchor out, which is illegal in Port Olímpic but people do it.

[NARRATOR] I've never done this math before. I've never needed to. The contracts have always been there—the Berlin client, the fintech in Amsterdam, the healthcare startup in London. The work has always arrived, like weather, like tides, like something natural and inevitable.

[NARRATOR] But David's work was natural and inevitable too, until it wasn't.

[NARRATOR] I close the notebook. I don't close my eyes. I lie in the V-berth and look at the curved ceiling of the hull, six inches above my face, and I listen to the water against the fiberglass, and I think about David in Mechelen, in his house with his mortgage and his kids and his 4,847 pull requests, lying in his own bed, looking at his own ceiling, doing his own math.

[NARRATOR:quiet] The difference between us is that David knows what he's lost. I'm still pretending I have something to lose.

[NARRATOR] Sleep comes late. The boat rocks. Somewhere, a halyard I forgot to secure taps against the mast—a small, irregular, insistent sound, like a question being asked over and over.

[NARRATOR] I don't answer it.

---
