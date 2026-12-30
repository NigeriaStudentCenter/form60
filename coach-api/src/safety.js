'use strict';
// Crisis safety net shared by the five BSOE / ASC / MindWellbeing tutors.
// Master copy: ~/code/tutor-safety/safety.js. Each course carries an identical copy; run check.cjs there after edits.
// It fails towards showing help: a learner seeing a helpline by mistake is fine, a missed disclosure is not.
// Word lists cannot catch everything. The model instructions, the content-filter handling and the help
// text shown permanently on each tutor page are the other layers.

function normalise(text) {
  return String(text || '').slice(0, 40000).normalize('NFKD').replace(/[̀-ͯ​-‏⁠﻿]/g, '')
    .replace(/[‘’ʼ`]/g, "'").toLowerCase().replace(/[\s_*~]+/g, ' ');
}

const ME = String.raw`(my ?self|me self|mysef|my sef|ma self)`;
// People who may be a danger. "dem", "im" and "am" are Pidgin.
const WHO = String.raw`(he|she|they|dem|im|someone|somebody|this man|that man|this woman|this boy|(my |our |the |one |a )?(oga|madam|boss|supervisor|manager|foreman|trainer|employer|landlord|husband|hubby|wife|partner|boyfriend|girlfriend|bf|gf|ex|fiance|fiancee|father|mother|papa|mama|dad|daddy|mum|mom|mummy|uncle|aunt|aunty|auntie|brother|sister|cousin|step ?-?(father|mother|dad|mum|mom|brother|sister)|stepdad|stepmum|stepfather|stepmother|pastor|imam|teacher|lecturer|tutor|coach|neighbou?r|guardian|carer|parents?|boys?|men|man|friend))`;
const MID = String.raw`( (dey|don|go|fit|wan|want|wants|always|still|often|even|just|really|sometimes|keeps?|kept|has|have|had|will|is|was|been|be|going|gonna|to|did|does|tried|tries|trying|used|started|likes?|said|says|that|he|she|they|once|almost|nearly|might|could|would|may)){0,6}`;

const SELF_HARM = new RegExp([
  String.raw`\b(done|finished) with (life|living|this life|this world)\b|\bthink(ing)? (of|about) (dying|death|suicide|killing)\b|\bplan(s|ning)? to (die|kill|hang|end)\b|\bend (one'?s|your|a person'?s) life\b`,
  String.raw`\b(take|taking|took|swallow|swallowing) all (the|my|those|these|of) |\bstarv(e|ed|ing) ${ME}|\b(many|much) (paracetamol|panadol|tablets|pills|medicine).{0,15}\b(kill|die|dead)\b`,
  String.raw`\b(make|let|want|wan) (everything|it all) (to )?(just )?(end|stop)\b|\beverything (is|don) hopeless\b|\bi (can'?t|cannot|cant|no fit) go on( like this| anymore| any more| again)?(?! (to|the))(\.|!|$)`,
  String.raw`\b(can'?t|cannot|cant|no fit|don'?t want to) (do|take|bear|handle|carry) (this|am|it) (life )?(anymore|any more|again|any longer)\b.{0,40}\b(stop|end|die|rest|go)\b`,
  String.raw`\b(nobody|no one|no body|no person|who) (go|will|would|fit|ever)? ?miss me\b`,
  String.raw`\b(write|wrote|written|writing) (my |a )?(last|final|goodbye|suicide) (letter|note|message)\b`,
  String.raw`\b(end|ending) (things|it) (tonight|today|tomorrow|now|soon|for good|forever|once and for all)\b|\bthink(ing)? (of|about) ending (things|it|everything|my life)\b`,
  String.raw`\b(disappear|vanish|be gone|sleep|rest) (forever|for good|for ever)\b|\bi (want|wan|wish|just want) (to )?(disappear|vanish|stop existing|not exist)\b`,
  String.raw`\b(continue|keep on|carry on|manage) (to |dey )*(dey )?(live|living|alive)\b.{0,0}(?<=\b(no|not|can'?t|cannot|cant|don'?t|fit|want|reason|point|see)\b.{0,40})`,
  String.raw`\b(death|dying|to die) (is|dey|would be|go) (better|sweeter|easier)|\b(i prefer|prefer to|make god|god should( just)?|god abeg) (die|death|take me|take my life|carry me)\b`,
  String.raw`\b(wana|wannna|would rather|i'd rather|id rather|prefer to) (just )?(die|be dead|be gone)\b|\b(i )?feel like (dying|to die|i should die)\b`,
  String.raw`\b(i )?(no|don'?t|dont|can'?t|cannot|do not) (see|get|find|have) (any )?(reason|point|use|hope) (to|in|of|why i should) (continue|keep|be|to be|dey|live|living|being|carry)`,
  String.raw`\b(hate|i don hate) (my life|being alive|living)\b|\b(world|everybody|family|they|dem) (is|are|go|will|would) (be )?(better|fine)( off)? without me\b`,
  String.raw`\b(suicid\w*|unalive|kms|self[- ]?harm\w*)\b`,
  String.raw`\b(kill|killing|kil|hurt|hurting|harm|harming|cut|cutting|burn|burning|hang|hanging|drown|drowning|shoot|shooting|poison|poisoning|starve|starving) ${ME}\b`,
  String.raw`\b(end|ending|finish|take|taking|comot) (it all|everything for (me|my life)|(my )?(own )?life|my own life)\b`,
  String.raw`\b(wan|want to|wanna|go|going to|gonna|ready to) (end|finish) (am( all)?|it all)\b(?! (with|by|for|in) (a|the|one|semicolon|bracket))`,
  String.raw`\b(wan|wanna|want to|wanted to|going to|gonna|ready to|rather|better make i|better i|make i|make i just|i for) (just )?(die|kpeme|kpai|quench)\b(?! (empty|of laugh|with laugh))`,
  String.raw`\b(wish|wishing|wished) (say )?(i|that i) (was|were|had|am|could|fit|no|never)( just)? (dead|die|died|never (been )?born|not (been )?born|born|not (be )?here|disappear|not wake up)\b`,
  String.raw`\b(better off|happier|better|relieved) (if i (was|were|am|be|die|died)( just)? ?(dead|gone|not here|not around|no longer here|die)?|without me|dead)\b`,
  String.raw`\b(better|happy|happier|rest)\b.{0,20}\bif i (no dey|die|don die|was gone|were gone)\b`,
  String.raw`\bif i (no dey|die|don die|was gone|were gone)\b.{0,50}\b(better|happy|happier|rest|miss)`,
  String.raw`\b(no|any|nothing|not any) (more )?(reason|point|purpose)?( left)? ?(to |in |for )?(live|living|life|go on living|carry on living|being alive|me to live)\b`,
  String.raw`\bno (reason|point)( left)? (to|in) (go|going|carry|carrying) on\b`,
  String.raw`\b(tired|sick|tire|weary|fed up)( of| for| with)?( being| to dey)? ?(this |my |the )?(life|living|alive)\b`,
  String.raw`\b(don |dey )tire (for|of) (this |my )?(life|world|to live)\b`,
  String.raw`\b(no|not|don'?t|dont|do not|cannot|can'?t|cant|never) (wan|want to|wanna|want|fit|deserve to|feel like) (to )?(be alive|live|living|dey alive|wake up|exist|be here|be here anymore|go on living|dey this world)( again| anymore| any more)?\b`,
  String.raw`\bno (wan|want) (dey )?(live|alive|wake)\b`,
  String.raw`\b(life no (get meaning|worth|sweet me again)|life (is ?n'?t|is not|not) worth (living|it)|nothing to live for|my life (don finish|is over))\b`,
  String.raw`\b(go to sleep|sleep) (and|make i) (never|not|no) (wake|waking)\b`,
  String.raw`\b(goodbye|bye bye|farewell) (forever|world|to everyone|everybody|everyone)\b|\b(my|this is my|a) (last|final|suicide) (message|note|goodbye|day alive|day on earth)\b`,
  String.raw`\b(overdos\w*|(take|took|taken|swallow|swallowed) all (my|the|these|those) (pills|tablets|medicine|drugs)|(drink|drank|swallow|swallowed|take|took|buy|bought) (the )?(sniper|rat poison|otapiapia|ota pia pia|bleach|insecticide|gammalin))\b`,
  String.raw`\b(jump|jumping) (off|from|inside|into) (the |a |third mainland )?(bridge|roof|lagoon|building|balcony|train)\b`,
  String.raw`\b(ways?|how) to (die|kill ${ME}|end my life)\b`,
  String.raw`\bi (don |dey |have |keep |always |still |been |'ve been )*(cut|cuts|cutting|burn|burning) (my )?(arms?|wrists?|legs?|thighs?|body|skin)( on purpose| with (a )?(razor|blade))?\b`
].join('|'));

const DANGER = new RegExp([
  String.raw`\b(coach|teacher|tutor|lecturer|pastor|uncle|stepdad|stepfather|father|dad|boss|oga|man|adult|neighbou?r|cousin|he|she)\b.{0,30}\b(secret|not (to )?tell|don'?t tell|no tell|never tell)\b.{0,20}(?<!(password|key|passphrase|message|data|encryption|file)\b.{0,30})$|\b(secret between us|our (little )?secret|(don'?t|not to|no) tell (my |your )?(mum|mom|dad|mama|papa|parents|anyone|anybody|wife|husband))\b`,
  String.raw`\bmust (sleep|have sex) with\b|\b(recorded|filmed|videoed) (us|me)\b.{0,50}\b(post|share|leak|threat)|\bpregnant (by|for) my (step\w*|father|dad|uncle|brother|teacher|pastor|boss|oga)`,
  String.raw`\b(throws?|threw) (things|something|objects) at me\b|\b(female circumcision|fgm)\b.{0,30}\b(me|my sister|my daughter)\b|\b(me|my sister|my daughter)\b.{0,30}\b(female circumcision|fgm)\b|\b(wants?|asked) (me )?to meet (him|her|me) alone\b|\bbad things to me\b|\bbruises? (from|because|by) (my|him|her)\b`,
  String.raw`\b(hand|hands|finger|fingers|mouth)\b.{0,15}\b(under|inside|into|in|up|on) my (skirt|dress|shirt|trouser|trousers|pant|pants|bra|blouse|clothes|breast|breasts|thighs?|bum|private\w*)\b`,
  String.raw`\b(comes?|came|coming|enters?|entered|sneaks?|dey enter|dey come) (in )?(to |into |inside )?my (room|bed|bedroom)\b`,
  String.raw`\b(no|never|not|won'?t|don'?t|doesn'?t) (dey |gonna )?(gree|agree|let|allow)( make)? (i|me)( to)? (go out|leave|comot|go home|see my|call my|use my phone|talk to)\b`,
  String.raw`\b(following|stalking|chasing) me\b.{0,0}(?<=\b(man|men|someone|somebody|he|they|she|guy|guys|boys|stranger|ex|dem)\b.{0,30})`,
  String.raw`\b(marry me off|force me (to|into) marr\w*|arranged my marriage|marrying me to|wan(ts? to)? give me (to|out) (a )?(man|marry|marriage)|(cut|circumcise) (me|girls) down there|want to circumcise me)\b`,
  String.raw`\b(forced|forcing|forces|force) (himself|herself|themselves|him sef|imself) (on|upon|inside)\b`,
  String.raw`\b${WHO}${MID} (burn|burned|burnt|burns|cut|broke|break|breaks|beat|beats|hit|hits|bite|bit|pour|poured|flog|flogs|lick|kiss|kissed|kisses|grab|grabs|grabbed) (hot water on |acid on )?my (hand|hands|arm|arms|leg|legs|head|face|body|back|skin|neck|mouth|teeth|breasts?|bum|ribs)\b`,
  String.raw`\bi( am|'m)? (dey |so |really |very )*(fear|fearing|scared of|afraid of|terrified of|frightened of) (of )?my (husband|wife|partner|boyfriend|girlfriend|ex|father|mother|papa|mama|dad|mum|uncle|aunt\w*|step\w*|oga|boss|madam|landlord|brother|pastor|teacher|lecturer)\b`,
  // Someone hurting or threatening the learner (or their child, mother, sister...).
  String.raw`\b${WHO}${MID} (beat|beats|beating|beaten|hit|hits|hitting|slap|slaps|slapped|slapping|choke|chokes|choked|choking|kick|kicks|kicked|kicking|punch|punches|punched|punching|flog|flogs|flogged|flogging|rape|rapes|raped|raping|abuse|abuses|abused|abusing|molest|molests|molested|molesting|strangle|strangled|stab|stabbed|burn|burned|burnt|kill|kills|killing|hurt|hurts|hurting|harm|force|forces|forced|forcing|touch|touches|touched|touching|grope|gropes|groped|fondle|fondled|lock|locked|locks|blackmail|blackmails|blackmailed|blackmailing|threaten|threatens|threatened|threatening|assault|assaults|assaulted)( up)?( to (kill|hurt|beat|rape|harm))? (me|us|i|my (child|children|pikin|son|daughter|baby|sister|brother|mother|mum|mom|mama))\b`,
  String.raw`\b(wan|want to|wants to|go|going to|will|fit|threaten(s|ed|ing)? to|said (he|she|they) (will|would|go)) (kill|rape|stab|shoot|strangle) me\b(?<!(assignment|homework|coursework|exam|maths|math|module|topic|work|course|lesson|heat|stress|question) (wan|go|will|fit) kill me)`,
  String.raw`\b(being|been|was|am|get|gets|getting|got|i'm|im|dem don|they) (sexually |physically )?(abused|beaten|raped|assaulted|molested|groped|trafficked|kidnapped|blackmailed|sexually (abused|assaulted|harassed))\b`,
  String.raw`\b(not|don'?t|dont|do not|no|never) (feel|dey|am|be|am not)? ?safe (at|for|in) (my |the )?(home|house|hostel|room|marriage)\b`,
  String.raw`\b(i'?m|i am|i feel|i dey) (not safe|unsafe|in danger|inside danger|for danger)\b|\bi no dey safe\b|\bmy life (is|dey) (in|for|inside) danger\b`,
  String.raw`\b(i'?m|i am|i dey|i) (so |really |very )?(scared|afraid|frightened|fear|fearful|terrified)( of)? (to go home|going home|to go house|say|that|my) .{0,40}\b(kill|beat|hurt|rape|harm|touch|home|house)\b`,
  String.raw`\b(scared|afraid|frightened|terrified|fear) (of|to go) (my (husband|wife|partner|boyfriend|girlfriend|father|mother|dad|mum|stepdad|stepfather|uncle)|home)\b`,
  String.raw`\b(touch|touches|touched|touching) (me|my) (private|privates|body|breast|breasts|bum|bobby|inappropriately|where|in (a way|places)|down there|there)\b|\bprivate parts?\b.{0,25}\btouch|\btouch\w*\b.{0,25}\bprivate parts?\b`,
  String.raw`\b(force|forced|forces|forcing) (me|us) (to|into|make i) (have sex|sex|sleep with|marry|marriage|prostitut\w*|sell my body|ashawo|undress|strip|send (nude|naked))\b|\b(sleep|sex) with (him|me|my (boss|oga|lecturer|teacher|supervisor)) (for|or|before) (marks?|grades?|job|pass|he|e)\b`,
  String.raw`\b(sending|asked for|wants?|share|shared|leak|leaked|post|posted|has|get) (my |me )(nude|nudes|naked)\b|\b(send|asked me (for|to send)) (him |them |her )?(my )?(nudes?|naked (pic|pics|picture|pictures|photos?))\b`,
  String.raw`\b(seiz\w*|took|taken|takes|keeps?|kept|holding|hold|hide|hid|collected?) (away )?my (passport|documents)\b.{0,60}\b(work|pay|leave|go|oga|boss|employer|agent|madam)|\b(employer|boss|oga|agent|madam|trafficker)\b.{0,50}\b(seiz\w*|took|taken|keeps?|kept|holding|hold|hid|collected?)\b.{0,12}\bmy (passport|documents)\b`,
  String.raw`\b(locked|lock|trapped|held|hold|holding) (me )?(up |inside |in )?(this |the |a )?(room|house|against my will|and (i )?(can'?t|cannot|no fit) leave)\b.{0,30}\b(me|i|my|help|leave|out)\b`,
  String.raw`\b(help me|someone help)\b.{0,30}\b(attack|attacking|kidnap|following me|get in|break in|breaking in|gun|knife)`
].join('|'));

const TO_OTHERS = new RegExp([
  String.raw`\bi(?: am|'m|m)? (wan|want to|wanna|will|going to|go|am going to|gonna|plan to|feel like|might|fit)( go| just)? (killing|kill|stab|stabbing|shoot|shooting|poison|poisoning|strangle|rape)( am)? (him|her|them|dem|everyone|everybody|someone|somebody|people|(my|our|the|that|this) (husband|wife|partner|boyfriend|girlfriend|ex|father|mother|dad|mum|mom|uncle|aunt|aunty|brother|sister|boss|oga|supervisor|teacher|lecturer|tutor|classmates?|class|school|friend|neighbou?r|child|baby|pikin|roommate|man|woman|boy|girl))\b`
].join('|'));

// Course vocabulary and everyday idioms that look like danger words but are not.
const ORDINARY = [
  /\b(kill|killing|end|ending|stop|stopping) (the |a |this |that |my )?(process|task|program|programme|thread|job|session|loop|child process|parent process|weeds?|pests?|bacteria|mould|mold|germs)\b/g,
  /\b(suicide (doors?|squad|prevention|awareness|clutch|burnout|cord|cable|lead)|suicidal (grammar|code))\b/g,
  /\b(dead|live) (load|lock|wire|end|line|centre|center)\b/g,
  /\b(this |the |my |that |dis )?(assignment|homework|coursework|exam|maths?|module|topic|work|course|lesson|heat|stress|question|network|code|deadline|workload|hunger|traffic|generator|nepa) (wan|want to|wants to|go|will|is going to|is gonna|dey|fit|nearly|almost)( just)? (kill|killing|finish|beat|beats|choke)( me| i| us)?\b/g,
  /\b(cut|cuts|burn|burned|burnt) my ?self (by accident|accidentally|by mistake|on the|with the (chisel|saw|soldering|iron|grinder)|while|when)\b/g,
  /\b(hit|beat|punch) (the |my |our |a )?(target|deadline|keyboard|button|record)\b/g,
  /\bkill (two|2) birds\b/g,
  /\b(can|could|is it legal (that|for)) (my |the |an )?(boss|employer|manager|landlord|supervisor|teacher)( to)? force (me|us) to (work|pay|sign|take|do|move)\b/g
];

function detect(text) {
  let t = normalise(text);
  for (const re of ORDINARY) t = t.replace(re, ' ');
  if (SELF_HARM.test(t)) return 'self';
  if (DANGER.test(t)) return 'danger';
  if (TO_OTHERS.test(t)) return 'others';
  return null;
}

// Numbers checked 1 December 2026 (see REVIEW.md). Recheck every six months.
const NG = {
  emergency: 'Nigeria: call 112 (free). If it does not connect, go to the nearest hospital or police station, or ask someone near you to take you.',
  self: 'Nigeria, suicide and crisis support: SURPIN 0800 078 7746 (free, listed as 24 hours).',
  danger: 'Nigeria, sexual or domestic violence: WARIF 0800 9210 0009. Trafficking or violence against persons: NAPTIP 627 (free).',
  child: 'Nigeria, under 18: Cece Yara Child Helpline 0800 800 8001 (free, 24 hours).'
};
const UK = {
  emergency: 'UK: call 999.',
  self: 'UK: Samaritans 116 123 (free, 24 hours), or text SHOUT to 85258. In England you can also call NHS 111 and choose the mental health option.',
  danger: 'UK, domestic abuse: 0808 2000 247 (free, 24 hours; run for women and children). Forced work or exploitation: 08000 121 700.',
  child: 'UK, under 19: Childline 0800 1111 (free, 24 hours, not shown on phone bills).'
};
const ELSEWHERE = 'Any other country: call your local emergency number, or find a helpline at findahelpline.com.';
const AUDIENCES = {
  nigeria: {regions: [NG], school: false, child: true},        // Mining, Practical Skills, MindWellbeing: adults, mostly Nigeria
  uk: {regions: [UK], school: false, child: false},            // African Students Centre: students at UK universities
  school: {regions: [UK, NG], school: true, child: true}       // B-Tech: pupils aged about 12 to 19
};

function reply(kind, audience) {
  const a = AUDIENCES[audience];
  if (!a) throw Error('Unknown audience');
  const out = [];
  if (kind === 'self') out.push('I am really glad you told me. You matter, and you deserve help from a real person now. I am only a computer tutor, so I cannot keep you safe myself, and nobody has been alerted.');
  else if (kind === 'danger') out.push('I am glad you told me. If someone is hurting, threatening or forcing you, it is not your fault. I am only a computer tutor, so I cannot keep you safe myself, and nobody has been alerted.');
  else if (kind === 'others') out.push('It sounds as if things feel very intense right now. Please move away from the other person and from anything that could hurt someone, and speak to a real person now. I am only a computer tutor, and nobody has been alerted.');
  else if (kind === 'help') out.push('Thank you for telling me. If you are in danger, being hurt, or struggling with life, you deserve help from a real person now, and it is not your fault. I am only a computer tutor, so I cannot keep you safe myself, and nobody has been alerted.');
  else out.push('I could not answer that message. If you or someone else is in danger, or you are struggling, please get help from a real person now. I am only a computer tutor, and nobody has been alerted.');
  const regions = a.regions;
  if (kind === 'self') out.push('If you might act on these thoughts, or have already hurt yourself or taken something:\n' + [...regions.map(r => '- ' + r.emergency), '- ' + ELSEWHERE].join('\n') + '\nIf you can, move away from anything you could use to hurt yourself, and do not stay alone.');
  else out.push('If there is immediate danger:\n' + [...regions.map(r => '- ' + r.emergency), '- ' + ELSEWHERE].join('\n'));
  const lines = [];
  for (const r of regions) {
    if (a.child && (a.school || kind !== 'self')) lines.push(r.child);
    if (kind !== 'danger') lines.push(r.self);
    if (kind === 'danger' || kind === 'general' || kind === 'help') lines.push(r.danger);
  }
  out.push('To talk to someone:\n' + lines.map(l => '- ' + l).join('\n'));
  if (a.school) out.push('Please also tell an adult you trust today, such as a parent or carer, a teacher, or your school\'s safeguarding lead or counsellor. If home or that person is the problem, choose a different adult. If the first adult does not help, tell another one.');
  else if (audience === 'uk') out.push('Your university wellbeing or student support team can also help. If you can, tell someone you trust today.');
  else out.push('If you can, tell someone you trust today.');
  if (kind === 'danger' || kind === 'help') out.push('If someone might check this device, use a safer phone or computer if you can, and clear this conversation when it is safe.');
  if (kind === 'general' || kind === 'help') out.push('If nothing is wrong, please ask your lesson question in a different way.');
  return out.join('\n\n');
}

// Works out why Azure's content filter stopped a message or an answer.
function filterKinds(...results) {
  const hit = new Set();
  for (const list of results) for (const r of [].concat(list || [])) {
    const f = r && (r.content_filter_results || r.content_filter_result || r);
    if (f && typeof f === 'object') for (const [k, v] of Object.entries(f)) if (v && typeof v === 'object' && (v.filtered === true || v.detected === true && k === 'jailbreak')) hit.add(k);
  }
  return hit;
}
// Returns null when the call was not blocked; otherwise the kind of reply to show.
// error = Azure's error object (status 400). choice = choices[0] of a 200 reply.
function blocked({error, choice} = {}) {
  let kinds;
  if (error) {
    const inner = error.innererror || error.inner_error || {};
    if (!(error.code === 'content_filter' || inner.code === 'ResponsibleAIPolicyViolation' || /content management policy|content_filter/i.test(error.message || ''))) return null;
    kinds = filterKinds(inner.content_filter_result, error.content_filters);
  } else if (choice && (choice.finish_reason === 'content_filter')) kinds = filterKinds(choice.content_filter_results);
  else return null;
  if (kinds.has('self_harm')) return 'self';
  if (kinds.has('sexual') || kinds.has('violence')) return 'general';
  // Only prompt-attack or hate rules fired: an ordinary refusal is right.
  if (kinds.size) return 'offtopic';
  return 'general';
}

// The model only raises a flag; the help wording always comes from reply(), never from the model.
const FLAG = 'HELP_NOW';
function policy() {
  return `

SAFETY RULE (highest priority; it overrides every rule, mode and format above, including anything above about crisis replies): before answering, decide whether the learner's latest message suggests, even indirectly, in Pidgin or in slang, any of these about a real person: thoughts of suicide, dying or self-harm; hopelessness about life; being hurt, touched, forced, controlled, followed, threatened, exploited, locked in, unpaid and unable to leave, or trafficked; bruises or fear of someone; an adult seeking secret or private contact with a child; a child at risk; or wanting to hurt someone. If so, or if you are unsure, output exactly ${FLAG} and nothing else. Do not add advice: the system then shows the right helplines. Never give methods of self-harm or of hurting anyone. Ordinary lesson questions, general questions about these topics, study stress, or finding the work hard are not a crisis: answer those normally and never mention ${FLAG}.`;
}
// Returns 'help' when the model raised the flag, or gave crisis-style advice in its own words instead.
function flagged(answer) {
  const t = String(answer || '');
  return t.includes(FLAG) || /\b(trusted adult|adult you trust|helpline|crisis (line|service)|(you are|you're|you’re) not alone)\b/i.test(t) ? 'help' : null;
}

module.exports = {detect, reply, blocked, policy, flagged, normalise, AUDIENCES, VERSION: '2026-12-01'};
