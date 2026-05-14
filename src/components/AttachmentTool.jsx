import { useState, useRef } from "react";

// ─── ECR-R Items (Fraley, Waller & Brennan, 2000) ────────────────────────────
const ECR_ITEMS = [
  { id:1,  dim:"AV", reversed:false, text:"I prefer not to show a partner how I feel deep down." },
  { id:2,  dim:"AX", reversed:false, text:"I worry about being abandoned." },
  { id:3,  dim:"AV", reversed:true,  text:"I am very comfortable being close to romantic partners." },
  { id:4,  dim:"AX", reversed:false, text:"I worry a lot about my relationships." },
  { id:5,  dim:"AV", reversed:false, text:"Just when my partner starts to get close to me I find myself pulling away." },
  { id:6,  dim:"AX", reversed:false, text:"I worry that romantic partners won't care about me as much as I care about them." },
  { id:7,  dim:"AV", reversed:false, text:"I get uncomfortable when a romantic partner wants to be very close." },
  { id:8,  dim:"AX", reversed:false, text:"I worry a fair amount about losing my partner." },
  { id:9,  dim:"AV", reversed:false, text:"I don't feel comfortable opening up to romantic partners." },
  { id:10, dim:"AX", reversed:false, text:"I often wish that my partner's feelings for me were as strong as my feelings for them." },
  { id:11, dim:"AV", reversed:false, text:"I want to get close to my partner, but I keep pulling back." },
  { id:12, dim:"AX", reversed:false, text:"I often want to merge completely with romantic partners, and this sometimes scares them." },
  { id:13, dim:"AV", reversed:false, text:"I am nervous when partners get too close to me." },
  { id:14, dim:"AX", reversed:false, text:"I worry about being alone." },
  { id:15, dim:"AV", reversed:true,  text:"I feel comfortable sharing my private thoughts and feelings with my partner." },
  { id:16, dim:"AX", reversed:false, text:"My desire to be very close sometimes scares people away." },
  { id:17, dim:"AV", reversed:false, text:"I try to avoid getting too close to my partner." },
  { id:18, dim:"AX", reversed:false, text:"I need a lot of reassurance that I am loved by my partner." },
  { id:19, dim:"AV", reversed:true,  text:"I find it relatively easy to get close to my partner." },
  { id:20, dim:"AX", reversed:false, text:"Sometimes I feel that I force my partners to show more feeling, more commitment." },
  { id:21, dim:"AV", reversed:false, text:"I find it difficult to allow myself to depend on romantic partners." },
  { id:22, dim:"AX", reversed:true,  text:"I do not often worry about being abandoned." },
  { id:23, dim:"AV", reversed:false, text:"I prefer not to be too close to romantic partners." },
  { id:24, dim:"AX", reversed:false, text:"If I can't get my partner to show interest in me, I get upset or angry." },
  { id:25, dim:"AV", reversed:true,  text:"I tell my partner just about everything." },
  { id:26, dim:"AX", reversed:false, text:"I find that my partner(s) don't want to get as close as I would like." },
  { id:27, dim:"AV", reversed:true,  text:"I usually discuss my problems and concerns with my partner." },
  { id:28, dim:"AX", reversed:false, text:"When I'm not involved in a relationship, I feel somewhat anxious and insecure." },
  { id:29, dim:"AV", reversed:true,  text:"I feel comfortable depending on romantic partners." },
  { id:30, dim:"AX", reversed:false, text:"I get frustrated when my partner is not around as much as I would like." },
  { id:31, dim:"AV", reversed:true,  text:"I don't mind asking romantic partners for comfort, advice, or help." },
  { id:32, dim:"AX", reversed:false, text:"I get frustrated if romantic partners are not available when I need them." },
  { id:33, dim:"AV", reversed:true,  text:"It helps to turn to my romantic partner in times of need." },
  { id:34, dim:"AX", reversed:false, text:"When romantic partners disapprove of me, I feel really bad about myself." },
  { id:35, dim:"AV", reversed:true,  text:"I turn to my partner for many things, including comfort and reassurance." },
  { id:36, dim:"AX", reversed:false, text:"I resent it when my partner spends time away from me." },
];

const LIKERT_LABELS = ["Strongly\nDisagree","Disagree","Slightly\nDisagree","Neutral","Slightly\nAgree","Agree","Strongly\nAgree"];

// ─── Style metadata (Australian English) ─────────────────────────────────────
const STYLES = [
  { id:"secure", name:"Secure", emoji:"🌿", tagline:"Comfortable with closeness and independence",
    color:"#2D5A4E", light:"#EAF3EF", mid:"#B8D9CF",
    description:"Securely attached people developed trust through consistent, responsive caregiving early in life. They feel comfortable with both intimacy and independence, navigating relationships without excessive fear of abandonment or engulfment. They are the relationship anchors — able to give and receive love without losing themselves.",
    positives:["Comfortable with emotional intimacy","Communicates needs directly and calmly","Trusts partners without constant reassurance","Recovers from conflict without lasting damage","Supports a partner's independence","High emotional self-awareness"],
    negatives:["May underestimate a partner's deep anxiety","Can seem emotionally 'too easy' to some","May struggle to understand why others find relationships so hard","Occasional blind spots to relationship problems"] },
  { id:"anxious", name:"Anxious / Preoccupied", emoji:"🌊", tagline:"Craves closeness, fears abandonment",
    color:"#6B3A2A", light:"#FAF0EB", mid:"#E4BFB0",
    description:"Anxiously attached people experienced inconsistent caregiving — sometimes warm and available, sometimes absent or distracted. This bred a hypervigilance: a finely tuned radar for signs of withdrawal, and an intense longing for closeness that can paradoxically push partners away. They love deeply but are prone to self-doubt and fear.",
    positives:["Deeply empathetic and emotionally attuned","Highly invested in relationships","Expressive and emotionally present","Will work hard to repair and reconnect","Notices subtleties in a partner's mood","Passionate and devoted partners"],
    negatives:["Prone to jealousy and insecurity","Needs frequent reassurance","Can become clingy or controlling under stress","Interprets ambiguity as rejection","Difficulty self-soothing","May sacrifice own needs to keep the peace"] },
  { id:"dismissive", name:"Dismissive-Avoidant", emoji:"🏔", tagline:"Values independence, uncomfortable with vulnerability",
    color:"#2A3F6B", light:"#EBF0FA", mid:"#B0BEDF",
    description:"Dismissively avoidant people learnt early that expressing needs or vulnerability led to emotional unavailability or criticism. They adapted by becoming self-sufficient — suppressing emotional needs and keeping a comfortable distance. They are often high-functioning and capable but struggle to let people in or ask for help.",
    positives:["Highly self-sufficient and capable","Calm under pressure","Respects a partner's autonomy instinctively","Rarely dramatic or reactive","Independent thinker","Often reliable and consistent in action"],
    negatives:["Emotionally unavailable during conflict","Shuts down or withdraws under pressure","Dismisses a partner's emotional needs","Difficulty identifying or expressing feelings","Prioritises logic over connection","May feel suffocated by normal intimacy"] },
  { id:"fearful", name:"Fearful-Avoidant", emoji:"🌀", tagline:"Desires and fears intimacy simultaneously",
    color:"#4A2D6B", light:"#F3EEFA", mid:"#CABFE0",
    description:"Fearful-avoidant (disorganised) attachment develops when early caregivers were both a source of comfort and fear — often through trauma, abuse, or chaotic environments. The result is a deep internal conflict: a longing for closeness alongside a fear that closeness itself is dangerous. Relationships can feel simultaneously necessary and threatening.",
    positives:["Profound emotional depth and sensitivity","Often highly creative and introspective","Capable of great empathy born from lived experience","Strong desire for authentic connection","Resilient — have survived real difficulty","Highly self-aware when in therapy or growth work"],
    negatives:["Alternates between clinging and pushing away","Hypervigilant to signs of danger in relationships","Prone to emotional dysregulation","Difficulty trusting even safe partners","Relationships can feel chaotic","May unconsciously recreate early patterns"] },
];

// ─── Personal growth data (Australian English) ───────────────────────────────
const GROWTH = {
  secure: {
    strengths:["Your natural comfort with intimacy is a genuine gift — in yourself and to your partners","You model healthy communication patterns that others can learn from","Your ability to give others the benefit of the doubt builds deep trust"],
    focus:["Deepen your empathy for partners with insecure attachment — their reality feels genuinely different","Resist the urge to 'fix' an anxious or avoidant partner too quickly; they need to be heard first","Stay curious — even secure attachment can drift if you stop investing in the relationship","Learn about your partner's attachment style so you can adapt rather than just react"],
    practices:["Ask your partner once a week: 'What do you need from me that I'm not giving?'","If your partner has anxious attachment, offer reassurance proactively rather than only in response to distress","If your partner has avoidant attachment, give them genuine space without withdrawing emotionally","Read about trauma-informed approaches to better understand fearful-avoidant attachment"],
  },
  anxious: {
    strengths:["Your deep capacity for love is real — protect it while learning to extend it to yourself","Your emotional attunement means you often notice what others miss in relationships","Your commitment to repair and reconnection is a relationship superpower"],
    focus:["Self-soothing: learn to regulate anxiety internally rather than always seeking reassurance externally","Challenge the narrative that silence or distance means abandonment — practise sitting with uncertainty","Build your own identity, interests, and friendships outside of your primary relationship","Communicate needs directly rather than hoping they'll be noticed, or acting out when they're not","Explore where the original wound came from — usually inconsistent early caregiving"],
    practices:["When you feel the urge to send an anxiety-driven 'checking in' text, wait 20 minutes first","Keep a journal of the times your fears did NOT come true — build an evidence base for yourself","Practise the phrase: 'I feel anxious right now, and I'm choosing not to act on it'","In conflict, take a break before reaching out — let the emotional flood pass","Therapy, particularly attachment-focused CBT or EMDR, can be transformative"],
  },
  dismissive: {
    strengths:["Your self-sufficiency and calm under pressure are genuine strengths","Your respect for independence can be deeply valuable to partners who feel smothered elsewhere","Your consistency and reliability communicate safety in action, even when words are hard"],
    focus:["Recognise that emotional unavailability, however unintentional, reads as rejection to partners","Practise identifying and naming your emotions — start with the basics: glad, sad, mad, scared","Understand that needing others is not weakness — it is a fundamental human truth","Notice your deactivating strategies: the tactics your nervous system uses to create distance","Challenge the belief that independence equals safety — interdependence is not the same as dependency"],
    practices:["Practise saying something vulnerable once a day — start small","When you want to pull away in conflict, say: 'I need some time to process, but I'm not going anywhere'","Schedule emotional check-ins with your partner so connection feels structured, not overwhelming","Ask your partner how they felt about a recent interaction — and just listen","Therapy, particularly psychodynamic or attachment-focused work, can help rewire early defences"],
  },
  fearful: {
    strengths:["Your capacity for self-reflection, when supported, is extraordinary","Your emotional depth means connections, when they feel safe, are profoundly meaningful","Your resilience in having survived difficult early experiences is real and significant"],
    focus:["Safety first: learning to feel safe in your own body is the foundation of everything else","Recognise the push-pull pattern and learn to name it in the moment: 'I'm doing the thing again'","Build a window of tolerance — the ability to experience emotion without being overwhelmed by it","Understand that not all intimacy is dangerous, even when it feels that way neurologically","Grieve the early experiences that made closeness feel unsafe — this is real loss"],
    practices:["Somatic therapies (EMDR, somatic experiencing) are particularly effective for this style","Practise co-regulation with a safe person: allow yourself to be soothed without fleeing","When you notice yourself pulling away suddenly, say: 'Something triggered me. I need a moment, not distance'","Build a vocabulary for your experience: 'I feel scared', not 'I feel nothing'","Move slowly in new relationships — give trust time to build before deciding it's not safe"],
  },
};

// ─── Partner pairing guidance (all 16 combinations) ──────────────────────────
// Key format: "myStyle_partnerStyle"
const PAIRINGS = {
  "secure_secure": {
    dynamic: "Two securely attached partners form one of the most stable and fulfilling relationship combinations. There is a mutual ease with closeness and separateness, and conflict is navigated without either person catastrophising or shutting down.",
    strengths: ["Conflict tends to resolve without lasting resentment","Both partners feel comfortable expressing needs directly","Genuine trust develops naturally on both sides","Plenty of space for both intimacy and individual growth"],
    watchFor: ["Even secure partnerships require ongoing investment — don't mistake ease for low-maintenance","Complacency can creep in when things feel 'too comfortable'","Growth edges may be subtler but still exist — check in regularly about unmet needs"],
    howToSupport: ["Continue modelling the communication skills that make this pairing work — it's not automatic forever","Make regular space for deeper emotional conversations, not just logistical ones","Celebrate what you have built and invest in rituals that keep the connection alive"],
  },
  "secure_anxious": {
    dynamic: "A secure partner can be enormously stabilising for an anxious partner. However, the anxious partner's need for reassurance can feel baffling or exhausting to the secure partner if they don't understand where it comes from — and the secure partner may inadvertently withhold the emotional responsiveness the anxious partner craves.",
    strengths: ["The secure partner can provide the consistent responsiveness the anxious partner has always needed","The anxious partner's emotional attunement can deepen the secure partner's own emotional awareness","With patience, this pairing can lead to genuine earned security for the anxious partner"],
    watchFor: ["Reassurance can become a cycle — offer it proactively to reduce the anxious partner's urge to seek it","The secure partner may feel 'pulled on' and need to set gentle limits on reassurance-seeking","The anxious partner may interpret the secure partner's contentment as disinterest"],
    howToSupport: ["Offer reassurance before they ask — proactive warmth is more effective than reactive soothing","Be consistent and predictable; the anxious partner's nervous system relaxes when patterns are stable","Name your feelings and intentions clearly: 'I need some quiet time, but I'm completely here for us'","Validate their experience without reinforcing the anxiety: 'It makes sense you'd feel that, and we are solid'"],
  },
  "secure_dismissive": {
    dynamic: "A secure partner paired with a dismissive-avoidant partner will often feel they are doing more emotional 'work' in the relationship. The dismissive partner values the security but may resist the depth of intimacy the secure partner naturally gravitates toward.",
    strengths: ["The secure partner can tolerate the dismissive partner's need for space without panicking","The dismissive partner's stability and reliability can complement the secure partner's warmth","Over time, the consistent safety offered by the secure partner can gently soften avoidant defences"],
    watchFor: ["The secure partner may feel emotionally alone or like they are always initiating closeness","Avoid interpreting their withdrawal as rejection — it is self-protection, not a statement about you","Don't push for emotional openness faster than they can manage; that triggers more withdrawal"],
    howToSupport: ["Create low-pressure entry points for emotional conversations — side-by-side activities work better than face-to-face intensity","Explicitly appreciate the ways they do show up, even if it doesn't look like emotional expressiveness","Give them advance notice before difficult conversations so they can prepare, not ambush them","Honour their need for autonomy without disappearing — show that closeness and independence can coexist"],
  },
  "secure_fearful": {
    dynamic: "This pairing requires the most patience from the secure partner. The fearful-avoidant partner desperately wants connection but is also frightened by it — and may push the secure partner away precisely when they feel closest. The secure partner's stability is a real gift here, but must be combined with deep understanding of trauma.",
    strengths: ["The secure partner's non-reactive steadiness is exactly what the fearful partner needs most","Consistent safety from the secure partner can begin to rewire the fearful partner's threat response","The fearful partner's emotional depth can enrich the secure partner's capacity for intimacy"],
    watchFor: ["Do not take the push-pull personally — it is not about you, it is about survival patterns","The secure partner may eventually feel destabilised by chronic uncertainty; self-care is essential","Resist the urge to fix or rescue — the fearful partner needs to develop their own safety, not become dependent on yours"],
    howToSupport: ["Make your presence reliably gentle — no sudden emotional demands or high-stakes conversations without warning","When they pull away, stay calm and available rather than pursuing: 'I'm here whenever you're ready'","Learn about trauma and the nervous system — this will transform your understanding of their behaviour","Suggest and support professional help, particularly somatic or trauma-focused therapy","Celebrate small moments of trust — they are enormous for someone with this attachment history"],
  },
  "anxious_secure": {
    dynamic: "Being with a secure partner is one of the most healing experiences available to an anxiously attached person. The secure partner's consistency gradually teaches the anxious partner's nervous system that love doesn't have to be earned or feared. Progress takes time and self-awareness on the anxious partner's part.",
    strengths: ["The secure partner provides the regularity and warmth that the anxious partner has always needed","Your emotional expressiveness and investment enrich the relationship for the secure partner","This pairing has genuine potential for the anxious partner to develop earned security over time"],
    watchFor: ["Be careful not to project past relationship patterns onto a partner who is actually showing up consistently","Reassurance-seeking can become self-defeating — practise self-soothing before reaching out","Trust the relationship data in front of you, not the anxiety narrative in your head"],
    howToSupport: ["Be transparent about your anxiety so your partner isn't navigating it blind: 'I know this is my stuff, and I'm working on it'","Receive reassurance graciously when it's offered — and notice when it's given without being asked","Thank your partner for their consistency — secure people also need to feel appreciated","Bring your needs to the table directly: 'I'm feeling a bit wobbly today, a hug would really help'"],
  },
  "anxious_anxious": {
    dynamic: "Two anxiously attached partners can create a deeply passionate, emotionally rich relationship — but also one prone to mutual triggering. When one partner spirals into anxiety, it often activates the other's. Conflict can escalate quickly, and both may seek reassurance simultaneously, leaving neither feeling truly soothed.",
    strengths: ["Deep mutual understanding of each other's emotional world","Extraordinary emotional intimacy when both partners feel safe","Both are highly invested in the relationship and in repair after conflict"],
    watchFor: ["The relationship can become emotionally exhausting for both partners if anxiety is left unaddressed","Be careful not to co-regulate in ways that amplify each other's distress","Jealousy, comparison, and competition for emotional attention can emerge"],
    howToSupport: ["Agree on a protocol for when both of you are flooded: take space, then reconnect — don't process in the heat of the moment","Work on individual self-soothing skills so you are not solely dependent on each other for regulation","Celebrate moments of security together — build a shared evidence base that the relationship is stable","Individual therapy for each partner is strongly advisable to work on the underlying patterns"],
  },
  "anxious_dismissive": {
    dynamic: "This is one of the most common — and most painful — pairings. The anxious partner's pursuit activates the dismissive partner's withdrawal, which intensifies the anxious partner's pursuit. Both partners are responding to their own attachment programming, but the cycle feels relentless. Growth is possible, but requires significant effort from both sides.",
    strengths: ["When it works, the complementary needs can fit — the anxious partner draws the dismissive partner out emotionally","The dismissive partner's calm can temporarily soothe the anxious partner's distress","Both styles have genuine gifts to offer the other"],
    watchFor: ["The pursue-withdraw cycle is the central risk — name it and interrupt it before it becomes the relationship's default","Avoid interpreting their withdrawal as 'they don't love me' — it is self-protection, not rejection","The anxious partner must develop self-soothing; the dismissive partner must develop emotional expression — this is non-negotiable for the relationship to work"],
    howToSupport: ["When you feel the urge to pursue, pause — ask yourself if the connection you need can be met by yourself first","Signal your needs clearly and directly without emotional escalation: 'I'm feeling disconnected and I'd like some time together tonight'","Name the dynamic when you see it: 'I notice I'm chasing and you're pulling back — can we stop and reset?'","Create a relationship agreement around bids for connection that works for both styles"],
  },
  "anxious_fearful": {
    dynamic: "Both partners in this pairing have high anxiety and a complex relationship with closeness. The fearful partner's push-pull can intensify the anxious partner's abandonment fears, while the anxious partner's intensity can trigger the fearful partner's withdrawal. However, there is profound mutual understanding of emotional pain.",
    strengths: ["Deep empathy — both know what it feels like to carry relational fear","Neither partner will dismiss the other's emotional experience","Strong potential for healing when both are committed to growth and supported by therapy"],
    watchFor: ["This pairing has a high risk of mutual triggering — both partners need individual support, not just couples work","The anxious partner must resist pursuing when the fearful partner withdraws","The fearful partner's hot-cold behaviour can feel cruel, even when it isn't intentional"],
    howToSupport: ["Practise naming your emotional state before it becomes a behaviour: 'I'm feeling frightened right now, not angry at you'","Agree on a calming protocol before conflict escalates — a code word or gesture to pause the interaction","Both partners benefit enormously from individual trauma-informed therapy before intensive couples work","Celebrate small acts of vulnerability — they are enormous steps for both of you"],
  },
  "dismissive_secure": {
    dynamic: "A secure partner offers the dismissive-avoidant person something rare and valuable: safety without pressure. The secure partner won't collapse if given space, and won't smother. This is an ideal environment for the dismissive partner to gradually develop more emotional availability — if they are willing to do the work.",
    strengths: ["The secure partner's consistency means the dismissive partner can trust without fear of engulfment","The dismissive partner's reliability and action-based love are genuinely appreciated by the secure partner","This pairing has real growth potential for the dismissive partner"],
    watchFor: ["The secure partner may eventually feel emotionally lonely if the dismissive partner doesn't grow toward them","Don't mistake your partner's patience for permission to remain emotionally closed off","The secure partner needs emotional reciprocity, not just reliability"],
    howToSupport: ["Take micro-steps toward emotional openness — share one small feeling a day","When your partner shares something emotional, resist the urge to problem-solve; try: 'That sounds really hard. Tell me more'","Notice when you are using busyness or practicality to avoid intimacy — and name it","Express appreciation for your partner's patience explicitly; they need to know it's noticed"],
  },
  "dismissive_anxious": {
    dynamic: "In this pairing, your emotional self-sufficiency and need for space can feel like abandonment to your anxious partner. Your natural deactivating strategies — going quiet, pulling back, focusing on tasks — land very differently to someone whose greatest fear is being left. Understanding this gap is essential.",
    strengths: ["Your calm can temporarily ground your partner during distress","Your straightforwardness is something the anxious partner may initially find reassuring","You have great potential to provide stability if you can learn to communicate it explicitly"],
    watchFor: ["Withdrawal, even for genuine self-care, reads as rejection to an anxious partner — communicate before you disappear","Your dismissal of your partner's emotional needs, even unintentionally, can be genuinely damaging","The pursue-withdraw cycle will escalate if you don't interrupt it from your end"],
    howToSupport: ["When you need space, give it a time and a reason: 'I need a couple of hours to decompress — I'll be back and we can connect then'","Offer reassurance proactively, not just when your partner is in distress — it prevents the cycle from starting","Practise validating their emotional experience even when you don't share it: 'I can see why that felt frightening'","Learn to tolerate emotional conversations without shutting down — this is the growth edge for you in this pairing"],
  },
  "dismissive_dismissive": {
    dynamic: "Two dismissive-avoidant partners may build a relationship that feels comfortable and conflict-free — largely because both avoid emotional depth. The relationship can function well on a practical level but may feel emotionally hollow over time, with neither partner getting their deeper (often unacknowledged) needs for connection met.",
    strengths: ["High mutual respect for autonomy and independence","Low-drama, stable day-to-day dynamic","Neither partner pressure the other for emotional availability they struggle to provide"],
    watchFor: ["The relationship may become more like a practical partnership than an intimate bond","Unaddressed emotional needs don't disappear — they tend to emerge as resentment, distance, or affairs","Crisis events (illness, loss, stress) can expose the lack of emotional infrastructure"],
    howToSupport: ["Schedule regular connection rituals — even if they feel unnecessary, they build emotional habits that become available in harder times","Practise small acts of emotional sharing with each other — start with positives before working toward harder conversations","Consider couples therapy proactively, not in crisis — a skilled therapist can create a safe container for emotional connection","Acknowledge to each other that closeness is uncomfortable and agree to stretch toward it together"],
  },
  "dismissive_fearful": {
    dynamic: "This pairing can feel deceptively compatible at first — the dismissive partner's distance gives the fearful partner enough space to feel safe. But the fearful partner also craves connection, and the dismissive partner's emotional unavailability will eventually trigger the fearful partner's abandonment fear, leading to an erratic push-pull dynamic.",
    strengths: ["Initial comfort with space and independence for both partners","The dismissive partner's calm can be temporarily reassuring to the fearful partner","Both have a real desire for connection underneath their defences"],
    watchFor: ["When the fearful partner swings toward closeness, the dismissive partner's withdrawal can feel catastrophic to them","The dismissive partner needs to develop emotional responsiveness — not just tolerate the fearful partner's swings","This pairing has high risk of mutual emotional unavailability masquerading as compatibility"],
    howToSupport: ["Educate yourself about fearful-avoidant attachment and trauma — their behaviour is not manipulation, it is a pain response","When they reach toward you, practise staying present rather than creating distance","Offer a consistent, calm presence: 'I'm not going anywhere' — and mean it","Be patient with the pace of trust-building; push too hard and they will flee"],
  },
  "fearful_secure": {
    dynamic: "A secure partner is arguably the most healing pairing available to someone with fearful-avoidant attachment. Their consistency, patience, and non-reactivity gradually introduce a new relational template: that closeness does not have to mean danger. Progress is rarely linear, but it is possible.",
    strengths: ["The secure partner models a way of being in relationships that the fearful partner has never experienced","Consistency from the secure partner can begin to rewire the fearful partner's threat response","Deep intimacy becomes possible when the fearful partner begins to genuinely trust"],
    watchFor: ["Your push-pull behaviour will test even a secure partner's resilience — transparency about your patterns helps","Try not to create distance as a test — it is unfair to your partner and reinforces your own fears","Beware of self-sabotaging when things are going well; the fear of losing good things is real for this style"],
    howToSupport: ["Be honest about your attachment patterns — name them when you notice them happening: 'I'm feeling scared and I know I'm pulling back'","Receive your partner's consistency as information: this person is safe, even when it doesn't feel that way","Invest in individual therapy to do the foundational trauma work alongside the relationship work","When you feel the urge to flee, try: 'I need a little space, but I'm coming back — this relationship matters to me'"],
  },
  "fearful_anxious": {
    dynamic: "Two people with high attachment anxiety and complex relationships to closeness can create a relationship of extraordinary depth — and extraordinary volatility. The fearful partner's hot-cold pattern collides directly with the anxious partner's abandonment fears. This pairing requires tremendous self-awareness and typically benefits significantly from professional support.",
    strengths: ["Mutual recognition of emotional pain and vulnerability","Both partners genuinely desire real connection","When stability is achieved, the intimacy can be profound"],
    watchFor: ["This pairing has some of the highest mutual triggering risk — both must develop individual regulation skills urgently","The anxious partner's pursuit will trigger the fearful partner's flight; the fearful partner's withdrawal will trigger the anxious partner's panic","Without intervention, this cycle can become abusive in its intensity"],
    howToSupport: ["Agree before you are in crisis: what does 'I need space' look like in your relationship? How long? What signals re-entry?","Practise naming your internal state before it becomes behaviour: 'I'm going into freeze, not abandoning you'","Both partners should be in individual therapy — this pairing usually cannot be stabilised with couples therapy alone","Build shared language for your patterns — humour and compassion can be powerful here once safety is established"],
  },
  "fearful_dismissive": {
    dynamic: "This pairing can feel initially compatible — both partners are comfortable with distance. But the fearful partner also craves closeness, and the dismissive partner's emotional unavailability will eventually activate the fearful partner's abandonment fear. The fearful partner may oscillate between withdrawal and desperate pursuit, both of which overwhelm the dismissive partner.",
    strengths: ["Initial space and autonomy suit both partners","Neither partner will be suffocated early in the relationship","Both have genuine emotional depth underneath their defences"],
    watchFor: ["When you swing toward closeness, your partner's withdrawal can feel catastrophic — manage expectations","The dismissive partner's emotional limitations will feel like rejection over time","This pairing risks becoming emotionally barren if neither partner grows toward greater availability"],
    howToSupport: ["Be explicit when you are moving between states: 'I'm craving connection today' or 'I need to retreat for a bit'","Don't interpret your partner's avoidance as evidence that you are unlovable — it is their pattern, not your verdict","Invest heavily in your own healing work so you are not solely dependent on the relationship for safety","Gently invite rather than demand emotional availability: low-pressure approaches work better with this partner"],
  },
  "fearful_fearful": {
    dynamic: "Two fearful-avoidant partners share a profound understanding of each other's pain — and a doubled vulnerability to the push-pull dynamic. When both partners simultaneously move into avoidance or simultaneously reach for closeness, the relationship may feel safe. But when their cycles are out of sync, the emotional turbulence can be destabilising for both.",
    strengths: ["Deep, visceral understanding of each other's fears and triggers","Extraordinary potential for emotional depth when both feel safe","Both partners genuinely want connection and are usually committed to growth"],
    watchFor: ["When cycles are out of sync — one pursues while the other withdraws — the dynamic can become chaotic","Both partners need strong individual foundations before the relationship can stabilise","Self-sabotage when things are going well is a real risk for both people in this pairing"],
    howToSupport: ["Develop a shared map of each other's cycles — when do you each tend to pursue, when do you withdraw?","Create explicit agreements about how to signal distress without it becoming behaviour that harms the other person","Prioritise individual trauma-informed therapy for both partners — this is not optional, it is essential","Celebrate every moment of genuine safety you create together — these are hard-won and meaningful"],
  },
};

// ─── Scoring helpers ──────────────────────────────────────────────────────────
function computeScores(answers) {
  let avSum=0, axSum=0, avN=0, axN=0;
  ECR_ITEMS.forEach(item => {
    const raw = answers[item.id];
    if (raw == null) return;
    const s = item.reversed ? (8 - raw) : raw;
    if (item.dim === "AV") { avSum += s; avN++; }
    else { axSum += s; axN++; }
  });
  return { av: avN ? avSum/avN : 4, ax: axN ? axSum/axN : 4 };
}
function classifyStyle({av, ax}) {
  if (av<=3.5 && ax<=3.5) return "secure";
  if (av<=3.5 && ax>3.5)  return "anxious";
  if (av>3.5  && ax<=3.5) return "dismissive";
  return "fearful";
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --cream:#FAF7F2;--ink:#1C1A18;--muted:#7A7670;--rule:#DDD8D0;--accent:#C4963A;
  --secure:#2D5A4E;--secure-l:#EAF3EF;--secure-m:#B8D9CF;
  --anxious:#6B3A2A;--anxious-l:#FAF0EB;--anxious-m:#E4BFB0;
  --dismiss:#2A3F6B;--dismiss-l:#EBF0FA;--dismiss-m:#B0BEDF;
  --fearful:#4A2D6B;--fearful-l:#F3EEFA;--fearful-m:#CABFE0;
}
body{background:var(--cream);color:var(--ink);font-family:'DM Sans',sans-serif;}
.app{min-height:100vh;}

.nav{position:sticky;top:0;z-index:100;background:var(--cream);border-bottom:1px solid var(--rule);
  padding:0 28px;display:flex;align-items:center;justify-content:space-between;height:56px;}
.nav-logo{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:500;letter-spacing:.08em;}
.nav-tabs{display:flex;gap:4px;}
.nav-tab{font-size:11px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;
  padding:6px 12px;border-radius:20px;border:none;cursor:pointer;background:transparent;
  color:var(--muted);transition:all .2s;}
.nav-tab:hover:not(:disabled){color:var(--ink);}
.nav-tab.active{background:var(--ink);color:var(--cream);}
.nav-tab:disabled{opacity:.32;cursor:default;}

.hero{padding:72px 32px 56px;max-width:740px;margin:0 auto;text-align:center;}
.eyebrow{font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);margin-bottom:18px;}
.hero h1{font-family:'Cormorant Garamond',serif;font-size:clamp(38px,6vw,64px);font-weight:300;line-height:1.1;margin-bottom:22px;}
.hero h1 em{font-style:italic;color:var(--accent);}
.hero p{font-size:16px;line-height:1.75;color:var(--muted);max-width:500px;margin:0 auto 34px;}
.cta{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:var(--cream);
  padding:13px 26px;border-radius:2px;font-size:13px;font-weight:500;letter-spacing:.06em;
  border:none;cursor:pointer;transition:opacity .2s;font-family:'DM Sans',sans-serif;}
.cta:hover{opacity:.84;}

.sec{max-width:840px;margin:0 auto;padding:0 32px 72px;}
.sec-head{display:flex;align-items:baseline;gap:20px;border-bottom:1px solid var(--rule);padding-bottom:14px;margin-bottom:44px;}
.sec-num{font-family:'Cormorant Garamond',serif;font-size:13px;color:var(--accent);font-weight:500;letter-spacing:.1em;}
.sec-ttl{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:400;}
.prose{font-size:15px;line-height:1.82;color:#3A3835;max-width:660px;}

.cards{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-bottom:52px;}
@media(max-width:620px){.cards{grid-template-columns:1fr;}}
.scard{border:1px solid var(--rule);border-radius:4px;overflow:hidden;transition:transform .2s,box-shadow .2s;}
.scard:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,0,0,.08);}
.scard-head{padding:22px 26px 18px;display:flex;align-items:flex-start;gap:14px;}
.scard-icon{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;margin-top:2px;}
.scard-name{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:500;margin-bottom:3px;}
.scard-tag{font-size:12.5px;color:var(--muted);line-height:1.4;}
.scard-body{padding:0 26px 26px;}
.scard-desc{font-size:13.5px;line-height:1.75;color:#3A3835;margin-bottom:18px;}
.traits{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.t-lbl{font-size:10px;font-weight:500;letter-spacing:.13em;text-transform:uppercase;margin-bottom:7px;}
.t-item{font-size:12.5px;line-height:1.6;color:#4A4845;display:flex;align-items:flex-start;gap:6px;margin-bottom:4px;}
.t-dot{width:5px;height:5px;border-radius:50%;flex-shrink:0;margin-top:6px;}

.dim-cards{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:36px;max-width:660px;}
@media(max-width:500px){.dim-cards{grid-template-columns:1fr;}}
.dim-card{background:#F5F5F2;border-radius:4px;padding:18px 20px;}
.dim-card-name{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:500;margin-bottom:7px;}

.q-intro{background:var(--ink);color:var(--cream);border-radius:4px;padding:28px 32px;margin-bottom:36px;}
.q-intro h3{font-family:'Cormorant Garamond',serif;font-size:23px;font-weight:400;margin-bottom:9px;}
.q-intro p{font-size:13.5px;line-height:1.8;color:#C8C4BC;}
.q-intro strong{color:var(--cream);}
.prog-wrap{height:3px;background:var(--rule);border-radius:2px;margin-bottom:36px;}
.prog-fill{height:100%;background:var(--accent);border-radius:2px;transition:width .35s ease;}
.q-block{margin-bottom:44px;}
.q-num{font-size:11px;font-weight:500;letter-spacing:.13em;text-transform:uppercase;color:var(--accent);margin-bottom:7px;}
.q-text{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:400;line-height:1.45;color:var(--ink);margin-bottom:18px;}
.likert-wrap{display:flex;flex-direction:column;gap:0;}
.likert-lbls{display:flex;margin-bottom:7px;padding:0 2px;}
.likert-lbl{font-size:9.5px;color:var(--muted);text-align:center;flex:1;line-height:1.3;white-space:pre-line;}
.likert-track{display:flex;gap:5px;}
.l-btn{flex:1;height:42px;border:1px solid var(--rule);border-radius:3px;background:white;cursor:pointer;
  font-size:13px;font-weight:500;color:var(--muted);transition:all .15s;
  display:flex;align-items:center;justify-content:center;font-family:'DM Sans',sans-serif;}
.l-btn:hover{border-color:#B0A898;background:var(--cream);color:var(--ink);}
.l-btn.sel{border-color:var(--ink);background:var(--ink);color:var(--cream);}
@media(max-width:500px){.l-btn{height:36px;font-size:11px;}.likert-lbl{font-size:8.5px;}}
.q-nav{display:flex;justify-content:space-between;align-items:center;padding-top:28px;border-top:1px solid var(--rule);}
.q-count{font-size:13px;color:var(--muted);}
.btn-p{background:var(--ink);color:var(--cream);padding:12px 26px;border-radius:2px;font-size:13px;font-weight:500;
  border:none;cursor:pointer;transition:opacity .2s;font-family:'DM Sans',sans-serif;}
.btn-p:hover:not(:disabled){opacity:.84;}
.btn-p:disabled{opacity:.33;cursor:not-allowed;}

.res-hero{text-align:center;padding:52px 32px 44px;border-bottom:1px solid var(--rule);margin-bottom:44px;}
.res-ttl{font-family:'Cormorant Garamond',serif;font-size:clamp(30px,5vw,48px);font-weight:300;line-height:1.15;margin-bottom:10px;}
.res-sub{font-size:14px;color:var(--muted);line-height:1.7;max-width:460px;margin:0 auto;}

.plot-wrap{display:flex;flex-direction:column;align-items:center;margin-bottom:44px;}
.plot-ttl{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:400;margin-bottom:4px;text-align:center;}
.plot-sub{font-size:12.5px;color:var(--muted);margin-bottom:20px;text-align:center;}
.plot-svg{width:100%;max-width:440px;height:auto;display:block;}

.dim-bars{margin-bottom:44px;}
.dim-bar-ttl{font-family:'Cormorant Garamond',serif;font-size:21px;font-weight:400;margin-bottom:18px;}
.dbar-row{margin-bottom:22px;}
.dbar-meta{display:flex;justify-content:space-between;margin-bottom:5px;}
.dbar-name{font-size:13px;font-weight:500;}
.dbar-val{font-size:13px;color:var(--muted);}
.dbar-edges{display:flex;justify-content:space-between;margin-bottom:5px;}
.dbar-edge{font-size:10px;color:var(--muted);letter-spacing:.04em;text-transform:uppercase;}
.dbar-track{height:10px;background:var(--rule);border-radius:5px;overflow:visible;position:relative;}
.dbar-fill{height:100%;border-radius:5px;transition:width 1.1s ease;}
.dbar-mid{position:absolute;left:50%;top:-3px;bottom:-3px;width:1.5px;background:rgba(0,0,0,.22);}

.p-card{border-radius:4px;overflow:hidden;margin-bottom:28px;}
.p-card-head{padding:26px 30px 22px;display:flex;align-items:flex-start;gap:18px;}
.p-icon{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:21px;flex-shrink:0;}
.p-name{font-family:'Cormorant Garamond',serif;font-size:27px;font-weight:500;margin-bottom:3px;}
.p-tag{font-size:12.5px;color:var(--muted);}
.p-body{padding:0 30px 30px;}
.p-desc{font-size:14.5px;line-height:1.82;color:#3A3835;}

/* PARTNER SECTION */
.partner-section{margin-bottom:48px;}
.partner-title{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:400;margin-bottom:8px;}
.partner-intro{font-size:13.5px;color:var(--muted);line-height:1.75;margin-bottom:24px;}
.partner-opts{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px;}
.partner-btn{padding:10px 18px;border:1px solid var(--rule);border-radius:2px;background:white;
  font-size:13px;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .18s;color:#3A3835;}
.partner-btn:hover{border-color:#B0A898;background:var(--cream);}
.partner-btn.sel{background:var(--ink);color:var(--cream);border-color:var(--ink);}
.partner-btn.unknown{border-style:dashed;}

.pairing-card{border-radius:4px;overflow:hidden;border:1px solid var(--rule);}
.pairing-header{padding:24px 28px 20px;display:flex;align-items:center;gap:16px;}
.pairing-emojis{font-size:22px;letter-spacing:4px;}
.pairing-label{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:500;}
.pairing-sublabel{font-size:12px;color:var(--muted);margin-top:3px;}
.pairing-body{padding:0 28px 28px;}
.pairing-dynamic{font-size:14px;line-height:1.8;color:#3A3835;margin-bottom:20px;padding:16px 20px;background:#F5F5F2;border-radius:3px;border-left:3px solid var(--accent);}
.pairing-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
@media(max-width:560px){.pairing-cols{grid-template-columns:1fr;}}
.pairing-col-label{font-size:10px;font-weight:500;letter-spacing:.13em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;}
.pairing-item{font-size:13px;line-height:1.7;color:#3A3835;display:flex;align-items:flex-start;gap:8px;margin-bottom:7px;}
.pairing-dot{width:5px;height:5px;border-radius:50%;flex-shrink:0;margin-top:6px;background:var(--accent);}
.pairing-dot.warn{background:#B07070;}
.pairing-how-label{font-size:10px;font-weight:500;letter-spacing:.13em;text-transform:uppercase;color:var(--muted);margin:20px 0 10px;}
.pairing-how-item{font-size:13px;line-height:1.7;color:#3A3835;display:flex;align-items:flex-start;gap:8px;margin-bottom:7px;}
.pairing-arr{font-size:11px;color:var(--accent);flex-shrink:0;margin-top:3px;}

.unknown-card{padding:28px;background:#F5F5F2;border-radius:4px;border:1px solid var(--rule);}
.unknown-card h4{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;margin-bottom:12px;}
.unknown-card p{font-size:13.5px;line-height:1.8;color:#3A3835;margin-bottom:10px;}

.g-section{margin-top:48px;}
.g-ttl{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:400;margin-bottom:7px;}
.g-intro{font-size:13.5px;color:var(--muted);line-height:1.75;margin-bottom:28px;}
.g-card{margin-bottom:16px;border:1px solid var(--rule);border-radius:4px;overflow:hidden;}
.g-head{padding:18px 22px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;transition:background .15s;}
.g-head:hover{background:rgba(0,0,0,.02);}
.g-head-l{display:flex;align-items:center;gap:12px;}
.g-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0;}
.g-name{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:500;}
.g-badge{font-size:10px;color:var(--accent);font-weight:500;letter-spacing:.08em;margin-left:4px;}
.g-chev{font-size:11px;color:var(--muted);transition:transform .2s;}
.g-chev.open{transform:rotate(180deg);}
.g-body{padding:0 22px 22px;}
.g-lbl{font-size:10px;font-weight:500;letter-spacing:.13em;text-transform:uppercase;margin:18px 0 9px;color:var(--muted);}
.g-item{display:flex;align-items:flex-start;gap:9px;font-size:13.5px;line-height:1.72;color:#3A3835;margin-bottom:7px;}
.g-arr{font-size:11px;color:var(--accent);flex-shrink:0;margin-top:3px;}

.ornament{text-align:center;color:var(--rule);font-size:18px;letter-spacing:12px;margin:44px 0;}
.retake-row{text-align:center;padding:36px 0;}
.retake-btn{background:transparent;border:1px solid var(--rule);padding:11px 26px;border-radius:2px;
  font-size:13px;color:var(--muted);cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
.retake-btn:hover{border-color:var(--ink);color:var(--ink);}

@keyframes fu{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
.fu{animation:fu .42s ease forwards;}
`;

// ─── Axis Plot ────────────────────────────────────────────────────────────────
function AxisPlot({ av, ax }) {
  const W=440, H=440, P=52, INN=W-P*2;
  const tx = v => P + ((v-1)/6)*INN;
  const ty = v => H-P - ((v-1)/6)*INN;
  const dotColor = av<=3.5&&ax>3.5?"#6B3A2A":av>3.5&&ax>3.5?"#4A2D6B":av<=3.5&&ax<=3.5?"#2D5A4E":"#2A3F6B";
  return (
    <div className="plot-wrap">
      <div className="plot-ttl">Your Position on the Attachment Map</div>
      <p className="plot-sub">Your dot shows where your scores place you across both dimensions.</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="plot-svg" role="img" aria-label="Attachment style scatter plot">
        <rect x={P}       y={P}       width={INN/2} height={INN/2} fill="#FAF0EB"/>
        <rect x={P+INN/2} y={P}       width={INN/2} height={INN/2} fill="#F3EEFA"/>
        <rect x={P}       y={P+INN/2} width={INN/2} height={INN/2} fill="#EAF3EF"/>
        <rect x={P+INN/2} y={P+INN/2} width={INN/2} height={INN/2} fill="#EBF0FA"/>
        {[1,2,3,4,5,6,7].map(v=>(
          <g key={v}>
            <line x1={tx(v)} y1={P} x2={tx(v)} y2={H-P} stroke="#DDD8D0" strokeWidth="0.6"/>
            <line x1={P} y1={ty(v)} x2={W-P} y2={ty(v)} stroke="#DDD8D0" strokeWidth="0.6"/>
          </g>
        ))}
        <line x1={tx(3.5)} y1={P} x2={tx(3.5)} y2={H-P} stroke="#1C1A18" strokeWidth="1.2" strokeDasharray="5 4" opacity=".3"/>
        <line x1={P} y1={ty(3.5)} x2={W-P} y2={ty(3.5)} stroke="#1C1A18" strokeWidth="1.2" strokeDasharray="5 4" opacity=".3"/>
        <rect x={P} y={P} width={INN} height={INN} fill="none" stroke="#DDD8D0" strokeWidth="1"/>
        <text x={P+INN*0.25} y={P+16} textAnchor="middle" fontSize="11" fill="#6B3A2A" fontFamily="DM Sans,sans-serif" fontWeight="500">Anxious</text>
        <text x={P+INN*0.75} y={P+16} textAnchor="middle" fontSize="11" fill="#4A2D6B" fontFamily="DM Sans,sans-serif" fontWeight="500">Fearful-Avoidant</text>
        <text x={P+INN*0.25} y={H-P-6} textAnchor="middle" fontSize="11" fill="#2D5A4E" fontFamily="DM Sans,sans-serif" fontWeight="500">Secure</text>
        <text x={P+INN*0.75} y={H-P-6} textAnchor="middle" fontSize="11" fill="#2A3F6B" fontFamily="DM Sans,sans-serif" fontWeight="500">Dismissive</text>
        {[1,2,3,4,5,6,7].map(v=>(
          <g key={v}>
            <text x={tx(v)} y={H-P+15} textAnchor="middle" fontSize="9" fill="#7A7670" fontFamily="DM Sans,sans-serif">{v}</text>
            <text x={P-7} y={ty(v)+4} textAnchor="end" fontSize="9" fill="#7A7670" fontFamily="DM Sans,sans-serif">{v}</text>
          </g>
        ))}
        <text x={W/2} y={H-2} textAnchor="middle" fontSize="10.5" fill="#7A7670" fontFamily="DM Sans,sans-serif" letterSpacing="1.2">AVOIDANCE →</text>
        <text x={11} y={H/2} textAnchor="middle" fontSize="10.5" fill="#7A7670" fontFamily="DM Sans,sans-serif" letterSpacing="1.2" transform={`rotate(-90,11,${H/2})`}>ANXIETY →</text>
        <circle cx={tx(av)} cy={ty(ax)} r="20" fill={dotColor} opacity=".1"/>
        <circle cx={tx(av)} cy={ty(ax)} r="11" fill={dotColor} opacity=".22"/>
        <circle cx={tx(av)} cy={ty(ax)} r="6.5" fill={dotColor}/>
        <circle cx={tx(av)} cy={ty(ax)} r="2.5" fill="white"/>
      </svg>
    </div>
  );
}

// ─── Partner pairing panel ────────────────────────────────────────────────────
function PartnerPanel({ myStyle }) {
  const [partnerStyle, setPartnerStyle] = useState(null);
  const mySI = STYLES.find(s => s.id === myStyle);

  const partnerOptions = [
    { id:"secure",     label:"Secure",              emoji:"🌿" },
    { id:"anxious",    label:"Anxious / Preoccupied", emoji:"🌊" },
    { id:"dismissive", label:"Dismissive-Avoidant",   emoji:"🏔" },
    { id:"fearful",    label:"Fearful-Avoidant",       emoji:"🌀" },
    { id:"unknown",    label:"I'm not sure",           emoji:"?" },
  ];

  const pairingKey = partnerStyle && partnerStyle !== "unknown" ? `${myStyle}_${partnerStyle}` : null;
  const pairing = pairingKey ? PAIRINGS[pairingKey] : null;
  const partnerSI = partnerStyle && partnerStyle !== "unknown" ? STYLES.find(s => s.id === partnerStyle) : null;

  return (
    <div className="partner-section">
      <div className="partner-title">Understanding Your Pairing</div>
      <p className="partner-intro">
        Knowing your own attachment style is only half the picture. Select your partner's style below — or choose "I'm not sure" — to see tailored guidance on how your two styles interact, what to watch out for, and how you can best support each other.
      </p>

      <div className="partner-opts">
        {partnerOptions.map(opt => (
          <button key={opt.id}
            className={`partner-btn${partnerStyle===opt.id?" sel":""}${opt.id==="unknown"?" unknown":""}`}
            onClick={() => setPartnerStyle(opt.id)}
          >
            {opt.emoji} {opt.label}
          </button>
        ))}
      </div>

      {partnerStyle === "unknown" && (
        <div className="unknown-card fu">
          <h4>When You're Not Sure of Your Partner's Style</h4>
          <p>That's completely okay — most people haven't done this kind of self-assessment, and it's not always easy to identify attachment patterns from the outside. Here are some general pointers for each possible scenario:</p>
          <p><strong>If your partner seems to need a lot of reassurance, gets anxious when you're unavailable, or takes distance personally</strong> — they may lean anxious. Prioritise consistency, proactive warmth, and clear communication.</p>
          <p><strong>If your partner tends to go quiet during conflict, values their independence strongly, or seems uncomfortable with emotional conversations</strong> — they may lean dismissive-avoidant. Prioritise low-pressure connection, giving space without disappearing, and appreciating non-verbal expressions of care.</p>
          <p><strong>If your partner alternates between intense closeness and sudden withdrawal, or seems to want connection and fear it simultaneously</strong> — they may lean fearful-avoidant. Prioritise patience, consistency, and learning about trauma responses.</p>
          <p><strong>If your partner seems generally comfortable with both intimacy and independence, and navigates conflict without catastrophising</strong> — they may be securely attached. The guidance throughout this tool will help you move toward that place together.</p>
          <p style={{marginTop:12,fontStyle:"italic",color:"var(--muted)"}}>You might also consider sharing this questionnaire with your partner so you can both understand your styles and explore the pairing guidance together.</p>
        </div>
      )}

      {pairing && partnerSI && (
        <div className="pairing-card fu">
          <div className="pairing-header" style={{background: `linear-gradient(135deg, ${mySI.light}, ${partnerSI.light})`}}>
            <div className="pairing-emojis">{mySI.emoji} + {partnerSI.emoji}</div>
            <div>
              <div className="pairing-label" style={{color: mySI.color}}>{mySI.name} <span style={{color:"var(--muted)",fontWeight:300}}>with</span> <span style={{color: partnerSI.color}}>{partnerSI.name}</span></div>
              <div className="pairing-sublabel">How your styles interact</div>
            </div>
          </div>
          <div className="pairing-body">
            <div className="pairing-dynamic">{pairing.dynamic}</div>
            <div className="pairing-cols">
              <div>
                <div className="pairing-col-label">What Works Well</div>
                {pairing.strengths.map((s,i)=>(
                  <div key={i} className="pairing-item"><span className="pairing-dot"/>{s}</div>
                ))}
              </div>
              <div>
                <div className="pairing-col-label">Watch Out For</div>
                {pairing.watchFor.map((s,i)=>(
                  <div key={i} className="pairing-item"><span className="pairing-dot warn"/>{s}</div>
                ))}
              </div>
            </div>
            <div className="pairing-how-label">How You Can Support Your Partner</div>
            {pairing.howToSupport.map((s,i)=>(
              <div key={i} className="pairing-how-item"><span className="pairing-arr">→</span>{s}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]         = useState("guide");
  const [answers, setAnswers] = useState({});
  const [result, setResult]   = useState(null);
  const [openG, setOpenG]     = useState({});
  const topRef = useRef(null);

  const answered = Object.keys(answers).length;
  const allDone  = answered === ECR_ITEMS.length;
  const rate = (id, val) => setAnswers(p => ({...p, [id]:val}));

  const submit = () => {
    const {av, ax} = computeScores(answers);
    setResult({av, ax, style: classifyStyle({av, ax})});
    setTab("results");
    setTimeout(() => topRef.current?.scrollIntoView({behavior:"smooth"}), 60);
  };

  const retake = () => {
    setAnswers({}); setResult(null); setOpenG({});
    setTab("quiz");
    setTimeout(() => topRef.current?.scrollIntoView({behavior:"smooth"}), 60);
  };

  const si = id => STYLES.find(s => s.id === id);

  return (
    <>
      <style>{CSS}</style>
      <div className="app" ref={topRef}>

        {/* NAV */}
        <nav className="nav">
          <span className="nav-logo">ATTACHMENT STYLES</span>
          <div className="nav-tabs">
            {[["guide","The Guide"],["quiz","ECR-R Questionnaire"],["results","Your Results"]].map(([id,lbl])=>(
              <button key={id} className={`nav-tab${tab===id?" active":""}`}
                disabled={id==="results"&&!result}
                onClick={()=>setTab(id)}>{lbl}</button>
            ))}
          </div>
        </nav>

        {/* ═══ GUIDE ═══ */}
        {tab==="guide" && (
          <div className="fu">
            <div className="hero">
              <p className="eyebrow">Psychology & Relationships</p>
              <h1>Understanding Your <em>Attachment Style</em></h1>
              <p>Attachment theory explains why we love the way we do — and why relationships can feel so confusing, painful, or elusive. This guide walks you through the four styles, their strengths, their shadows, and how to grow.</p>
              <button className="cta" onClick={()=>setTab("quiz")}>Take the ECR-R Questionnaire →</button>
            </div>

            <div className="sec">
              <div className="sec-head"><span className="sec-num">01</span><span className="sec-ttl">What Is Attachment Theory?</span></div>
              <p className="prose" style={{marginBottom:14}}>Attachment theory was first developed by psychiatrist John Bowlby in the 1960s and later expanded by researcher Mary Ainsworth. Its central insight is simple but profound: the patterns of relating we develop with our earliest caregivers become the templates we unconsciously use in all close relationships throughout our lives.</p>
              <p className="prose" style={{marginBottom:14}}>Ainsworth's research identified three original attachment patterns in children — secure, anxious, and avoidant — later expanded to include a fourth: disorganised. These categories are not rigid personality types. They are learnt strategies — your nervous system's best attempt to stay connected and safe, given the specific environment you were raised in.</p>
              <p className="prose" style={{marginBottom:52}}>The good news: attachment styles can change. They are not your destiny. But understanding your style — honestly, without judgement — is the beginning of changing it.</p>
            </div>

            <div className="sec" style={{paddingTop:0}}>
              <div className="sec-head"><span className="sec-num">02</span><span className="sec-ttl">The Four Attachment Styles</span></div>
              <div className="cards">
                {STYLES.map(s=>(
                  <div key={s.id} className="scard">
                    <div className="scard-head" style={{background:s.light}}>
                      <div className="scard-icon" style={{background:s.mid}}>{s.emoji}</div>
                      <div>
                        <div className="scard-name" style={{color:s.color}}>{s.name}</div>
                        <div className="scard-tag">{s.tagline}</div>
                      </div>
                    </div>
                    <div className="scard-body">
                      <p className="scard-desc">{s.description}</p>
                      <div className="traits">
                        <div>
                          <div className="t-lbl" style={{color:s.color}}>Strengths</div>
                          {s.positives.map((t,i)=>(
                            <div key={i} className="t-item"><span className="t-dot" style={{background:s.color}}></span>{t}</div>
                          ))}
                        </div>
                        <div>
                          <div className="t-lbl" style={{color:"#888"}}>Challenges</div>
                          {s.negatives.map((t,i)=>(
                            <div key={i} className="t-item"><span className="t-dot" style={{background:"#CCC"}}></span>{t}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ornament">· · ·</div>

              <div className="sec-head"><span className="sec-num">03</span><span className="sec-ttl">The Two Dimensions</span></div>
              <p className="prose" style={{marginBottom:18}}>Rather than sorting people into neat boxes, attachment researchers measure two continuous dimensions. Where you fall on each — not a simple category — is what truly captures your style.</p>
              <div className="dim-cards">
                {[
                  {name:"Attachment Anxiety", desc:"The degree to which you worry about being abandoned, unloved, or not valued by close partners. High anxiety = hypervigilance to rejection. Low anxiety = relative security in being loved."},
                  {name:"Attachment Avoidance", desc:"The degree to which you are uncomfortable with closeness and dependency. High avoidance = strong preference for self-reliance. Low avoidance = comfort with intimacy and interdependence."},
                ].map(d=>(
                  <div key={d.name} className="dim-card">
                    <div className="dim-card-name">{d.name}</div>
                    <p style={{fontSize:13,lineHeight:1.75,color:"#3A3835"}}>{d.desc}</p>
                  </div>
                ))}
              </div>

              <div className="sec-head" style={{marginTop:12}}><span className="sec-num">04</span><span className="sec-ttl">About the ECR-R</span></div>
              <p className="prose" style={{marginBottom:14}}>The questionnaire uses the <strong>Experiences in Close Relationships — Revised (ECR-R)</strong>, developed by Fraley, Waller & Brennan (2000). It is the most widely used and validated self-report measure of adult romantic attachment in psychological research, appearing in thousands of peer-reviewed studies worldwide.</p>
              <p className="prose" style={{marginBottom:14}}>The 36 items are split equally between the Anxiety and Avoidance dimensions. You will rate each statement on a 7-point scale from <em>Strongly Disagree</em> to <em>Strongly Agree</em>. Some items are reverse-scored automatically. There are no right answers — the most useful thing you can do is respond honestly.</p>
              <p className="prose" style={{marginBottom:32}}>The questionnaire takes approximately 8–10 minutes. It is most accurate for people currently in, or recently out of, a romantic relationship. If neither applies, answer based on how you generally feel or have felt in past close relationships.</p>
              <div style={{textAlign:"center"}}>
                <button className="cta" onClick={()=>setTab("quiz")}>Begin the ECR-R →</button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ QUIZ ═══ */}
        {tab==="quiz" && (
          <div className="fu">
            <div className="sec" style={{paddingTop:44}}>
              <div className="q-intro">
                <h3>Experiences in Close Relationships — Revised (ECR-R)</h3>
                <p>The statements below describe feelings people have in romantic relationships. Rate each one from <strong>1 (Strongly Disagree)</strong> to <strong>7 (Strongly Agree)</strong> based on how well it describes your typical experience. Answer for your current relationship, or if not in one, how you generally feel in romantic relationships.</p>
              </div>
              <div className="prog-wrap">
                <div className="prog-fill" style={{width:`${(answered/ECR_ITEMS.length)*100}%`}}/>
              </div>
              {ECR_ITEMS.map((item,idx)=>{
                const val = answers[item.id];
                return (
                  <div key={item.id} className="q-block">
                    <div className="q-num">Statement {idx+1} of {ECR_ITEMS.length}</div>
                    <div className="q-text">{item.text}</div>
                    <div className="likert-wrap">
                      <div className="likert-lbls">
                        {LIKERT_LABELS.map((lbl,i)=>(
                          <div key={i} className="likert-lbl">{lbl}</div>
                        ))}
                      </div>
                      <div className="likert-track">
                        {[1,2,3,4,5,6,7].map(v=>(
                          <button key={v} className={`l-btn${val===v?" sel":""}`}
                            onClick={()=>rate(item.id,v)}>{v}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="q-nav">
                <span className="q-count">{answered} of {ECR_ITEMS.length} answered</span>
                <button className="btn-p" disabled={!allDone} onClick={submit}>View My Results →</button>
              </div>
            </div>
          </div>
        )}

        {/* ═══ RESULTS ═══ */}
        {tab==="results" && result && (
          <div className="fu">
            <div className="sec" style={{paddingTop:44}}>

              <div className="res-hero">
                <div className="eyebrow">Your ECR-R Profile</div>
                <div className="res-ttl">
                  Primary style:{" "}
                  <span style={{color:si(result.style).color,fontStyle:"italic"}}>{si(result.style).name}</span>
                </div>
                <p className="res-sub">Based on your averaged scores across the Anxiety and Avoidance subscales. These are tendencies, not fixed traits — and both dimensions can shift with growth and experience.</p>
              </div>

              <AxisPlot av={result.av} ax={result.ax}/>

              <div className="dim-bars">
                <div className="dim-bar-ttl">Your Dimension Scores</div>
                <div className="dbar-row">
                  <div className="dbar-meta"><span className="dbar-name">Avoidance</span><span className="dbar-val">{result.av.toFixed(2)} / 7</span></div>
                  <div className="dbar-edges"><span className="dbar-edge">Low — comfortable with closeness</span><span className="dbar-edge">High — self-reliant, guarded</span></div>
                  <div className="dbar-track"><div className="dbar-fill" style={{width:`${((result.av-1)/6)*100}%`,background:"#2A3F6B"}}/><div className="dbar-mid"/></div>
                </div>
                <div className="dbar-row">
                  <div className="dbar-meta"><span className="dbar-name">Anxiety</span><span className="dbar-val">{result.ax.toFixed(2)} / 7</span></div>
                  <div className="dbar-edges"><span className="dbar-edge">Low — secure in being loved</span><span className="dbar-edge">High — fears abandonment</span></div>
                  <div className="dbar-track"><div className="dbar-fill" style={{width:`${((result.ax-1)/6)*100}%`,background:"#6B3A2A"}}/><div className="dbar-mid"/></div>
                </div>
                <p style={{fontSize:11.5,color:"var(--muted)",marginTop:10,lineHeight:1.6}}>The midpoint marker at 3.5 marks the threshold between Low and High for each dimension. Scores close to 3.5 on either axis indicate a blend of adjacent styles.</p>
              </div>

              {(()=>{
                const s = si(result.style);
                return (
                  <div className="p-card" style={{background:s.light,border:`1px solid ${s.mid}`}}>
                    <div className="p-card-head">
                      <div className="p-icon" style={{background:s.mid}}>{s.emoji}</div>
                      <div>
                        <div className="p-name" style={{color:s.color}}>{s.name} Attachment</div>
                        <div className="p-tag">{s.tagline}</div>
                      </div>
                    </div>
                    <div className="p-body"><p className="p-desc">{s.description}</p></div>
                  </div>
                );
              })()}

              <div className="ornament">· · ·</div>

              {/* Partner pairing section */}
              <PartnerPanel myStyle={result.style}/>

              <div className="ornament">· · ·</div>

              {/* Growth roadmap */}
              <div className="g-section">
                <div className="g-ttl">Your Personal Growth Roadmap</div>
                <p className="g-intro">Tailored guidance for your primary style. If your scores were close to the midpoint on either dimension, adjacent styles may also resonate — open any that feel relevant.</p>
                {STYLES.map(s=>{
                  const isPrimary = s.id === result.style;
                  const isOpen = openG[s.id] !== undefined ? openG[s.id] : isPrimary;
                  const g = GROWTH[s.id];
                  return (
                    <div key={s.id} className="g-card">
                      <div className="g-head" onClick={()=>setOpenG(p=>({...p,[s.id]:!isOpen}))}>
                        <div className="g-head-l">
                          <span className="g-dot" style={{background:s.color}}/>
                          <span className="g-name" style={{color:s.color}}>{s.name}</span>
                          {isPrimary && <span className="g-badge">YOUR STYLE</span>}
                        </div>
                        <span className={`g-chev${isOpen?" open":""}`}>▼</span>
                      </div>
                      {isOpen && (
                        <div className="g-body fu">
                          <div className="g-lbl">Acknowledge Your Strengths</div>
                          {g.strengths.map((item,i)=><div key={i} className="g-item"><span className="g-arr">✦</span>{item}</div>)}
                          <div className="g-lbl">Focus Areas</div>
                          {g.focus.map((item,i)=><div key={i} className="g-item"><span className="g-arr">→</span>{item}</div>)}
                          <div className="g-lbl">Practical Practices</div>
                          {g.practices.map((item,i)=><div key={i} className="g-item"><span className="g-arr">→</span>{item}</div>)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="retake-row">
                <button className="retake-btn" onClick={retake}>↩ Retake the Questionnaire</button>
              </div>
            </div>
          </div>
        )}

        {tab==="results" && !result && (
          <div style={{textAlign:"center",padding:"76px 32px"}}>
            <p style={{fontFamily:"Cormorant Garamond,serif",fontSize:23,color:"var(--muted)",marginBottom:22}}>You haven't completed the questionnaire yet.</p>
            <button className="cta" onClick={()=>setTab("quiz")}>Take the ECR-R →</button>
          </div>
        )}

      </div>
    </>
  );
}