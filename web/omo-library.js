// One register of the OMO clips used by the app. All 38 recovered clips are in omo-recovery-manifest.json.
// Clips play through HeyGen's own embed player: direct file links are signed and expire.
// Sampled frames compared 30 December 2026. The owner reports a qualified professional then reviewed the clips in use.
const MOVEMENT_VIDEOS={"incline":{"id":"52f074dd6bb14c14bc478ee5aaa68c6d","duration":15},
"push":{"id":"f5a8eebb8ded425ab0ebe2350559d6b7","duration":15},
"squat":{"id":"60b6dcbf6a78431f9fd3a009eebc6f5e","duration":15},
"slowSquat":{"id":"58dd9ea97db84d36a1d86bf9efb516cf","duration":15},
"bridge":{"id":"ef17ee16827740699c7ab07b02e47cf1","duration":15},
"row":{"id":"678a61686b3b451a8929f2c86ddf2c93","duration":15},
"kneePush":{"id":"1edbdfb4b1b24116bd0e375d7b342d44","duration":15},
"singleBridge":{"id":"d5336ddd7b5b41358451290271bdffc5","duration":15},
"bandStandingRow":{"id":"ba1b74ea28884225a6411c2a69870fac","duration":15},
"recovery2":{"id":"d9e34794bd8b407d92c0042a522e3734","duration":15},
"split":{"id":"3ad8cb78ac7048b18419ec3df5cc8f45","duration":15},
"calf":{"id":"d12a577d80474ad586d92f9fabeee569","duration":7},
"sidePlank":{"id":"dd15729b79bd4958b2193ed8ee5c7cf2","duration":7},
"dead":{"id":"765d8286fbe74ab38ffe68b02f4a3d69","duration":15},
"w":{"id":"4292dd23bb524b62b32e6e50fd9ec9f5","duration":15},
"wall":{"id":"2623ca1b153f4aff82af4aab1574e99b","duration":15},
"sit":{"id":"ef4d3e41fbab4530926512ff7dc314f4","duration":15},
"bird":{"id":"02803285c0144764ba11623908bb7e5c","duration":15},
"deadBug":{"id":"8a3c41554b7242c9b8b27b045d440580","duration":15}};
const VIDEO_REVIEW={
bird:'Two full reaches are shown, but the clip ends with a leg-only lift. Always move the opposite arm and leg together.',
calf:'The knees bend during parts of the movement. Keep your knees softly straight and lift only your heels.',
kneePush:'The hips fold at the top of each repetition. Keep a straight line from head to knees throughout.',
deadBug:'The opposite arm and leg do not always move together. Follow the written order instead.'
};
const VIDEO_NOTES={push:'Hips start a little high; aim for one straight line from shoulders to heels.',sit:'The head leaves the picture while standing. The chair is correctly against a wall.',split:'This clip lowers deeper than a beginner needs. A shallow bend is enough.',sidePlank:'The hips rise too high at the very end. Keep one straight line.',dead:'The moving foot briefly reaches the edge of the picture. Keep your heel sliding along the floor.',w:'The lower legs are outside the picture. This clip shows the upper-body movement only.'};
const omoEmbedURL=id=>'https://app.heygen.com/embeds/'+MOVEMENT_VIDEOS[id].id;
function videoFallback(id){return `<div class="notice"><b>${VIDEO_REVIEW[id]?'This OMO clip has a visible mistake.':'No OMO clip for this movement yet.'}</b><p>${VIDEO_REVIEW[id]||'Use the position guide and written cues.'}</p></div>`;}
function omoPlayer(id,name){const v=MOVEMENT_VIDEOS[id];if(!v)return '';return `<div class="omo-frame"><button type="button" class="omo-load" data-omo="${id}" data-omo-name="${name}"><span class="omo-play" aria-hidden="true">▶</span><span>Watch OMO · ${name}</span><small>${v.duration} seconds · silent · plays from HeyGen</small></button></div>`;}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest?.('[data-omo]');if(!b||!MOVEMENT_VIDEOS[b.dataset.omo])return;const f=document.createElement('iframe');f.src=omoEmbedURL(b.dataset.omo);f.title='OMO '+b.dataset.omoName+' clip';f.allow='fullscreen; encrypted-media';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);f.focus();});
