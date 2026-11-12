// Visual screening only: one frame per second across all 19 clips, 29 October 2026.
// This is not a qualified trainer's technique review.
const VIDEO_REVIEW={
incline:'Foot placement changes between repetitions instead of remaining fixed.',
sit:'The replacement still crops the head while standing, preventing a full-body demonstration.',
bird:'Shows separate arm and leg movements rather than the instructed opposite-arm-and-leg sequence.',
calf:'The replacement changes orientation and support position mid-sequence rather than showing one consistent setup.',
kneePush:'Hips fold between repetitions instead of maintaining the instructed head-to-knee alignment.',
deadBug:'The replacement does not consistently coordinate the opposite arm and leg as instructed.',
split:'The rear-foot placement changes during the sequence instead of staying fixed.'
};
const ARCHIVED_MOVEMENT_VIDEOS={};
MOVEMENT_VIDEOS.sidePlank={"id":"dd15729b79bd4958b2193ed8ee5c7cf2","url":"https://resource2.heygen.ai/videos/e46ef484830f487c903a0ced3ace173e/e46ef484830f487c903a0ced3ace173e/01a18df9-d442-7d67-bebb-82568e389810.mp4","duration":6};
Object.assign(MOVEMENT_VIDEOS,{"dead":{"id":"765d8286fbe74ab38ffe68b02f4a3d69","url":"https://resource2.heygen.ai/videos/e46ef484830f487c903a0ced3ace173e/e46ef484830f487c903a0ced3ace173e/01a18c03-6638-7d82-b24c-fba4e7822851.mp4"},"w":{"id":"4292dd23bb524b62b32e6e50fd9ec9f5","url":"https://resource2.heygen.ai/videos/e46ef484830f487c903a0ced3ace173e/e46ef484830f487c903a0ced3ace173e/01a18c03-b822-76ef-a6bf-040b7a38f957.mp4"}});
const VIDEO_NOTES={dead:'Framing limitation: the moving foot briefly reaches the edge of the picture. Keep your heel sliding along the surface; do not lift it to copy the crop.',w:'The lower legs are outside the frame. This preview illustrates the upper-body movement only.'};
MOVEMENT_VIDEOS.wall={"id":"2623ca1b153f4aff82af4aab1574e99b","url":"https://resource2.heygen.ai/videos/e46ef484830f487c903a0ced3ace173e/e46ef484830f487c903a0ced3ace173e/01a18bed-8e66-7e43-9c22-8a2efe60a916.mp4"};
for(const id of Object.keys(VIDEO_REVIEW)){ARCHIVED_MOVEMENT_VIDEOS[id]=MOVEMENT_VIDEOS[id];delete MOVEMENT_VIDEOS[id];}
function videoFallback(id){return `<div class="notice"><b>Omo preview — known errors.</b><p>${VIDEO_REVIEW[id]||'A suitable demonstration is not available.'} Restored for viewing at your request. This clip is not an approved technique demonstration. Follow the written cues rather than copying the error.</p><a href="#move/${id}">Read movement guidance →</a></div>`;}
