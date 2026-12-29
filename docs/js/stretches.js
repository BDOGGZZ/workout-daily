/* Held stretches, drawn the same way as the exercises. */
(() => {
const FR = { sw: 11, hw: 7, t: -90, f: [150, 30] }, SEAT = { ...FR, hip: [120, 142], lL: [84, 146, 118, 154], lR: [156, 146, 122, 153], f: [10, 170] };
const TAB = { hip: [92, 117], t: 0, aL: [138, 156], aR: [134, 156], lL: [96, 149, 65, 154], lR: [92, 150, 60, 154], f: [180, 180] };
const LOW = { hip: [106, 122], t: -86, lL: [84, 148, 53, 154], lR: [139, 123, 137, 153], f: [180, 0] };
const TOP = { ...FR, top: 1, hip: [120, 100] };
window.POSES = {
fold: { n: "Forward Fold", hip: [104, 92], t: 48, c: -5, hd: 98, aL: [126, 153], aR: [122, 154], lL: [106, 154], lR: [102, 154],
  do: "Hinge at your hips and hang forward. Bend your knees as much as you like and let your head go heavy.", easy: "Rest your hands on a chair or on your shins." },
lowlunge: { n: "Low Lunge", side: 1, ...LOW, aL: [118, 39, 0], aR: [108, 38, 0], do: "Step one foot forward and lower your back knee. Lift your chest and reach up.", easy: "Rest your hands on your front thigh and pad your back knee." },
child: { n: "Child's Pose", hip: [84, 136], t: 8, c: 7, hd: 26, aL: [167, 154, 0], aR: [164, 155, 0], lL: [112, 151, 80, 154], lR: [110, 152, 78, 155], f: [180, 180],
  do: "Sit your hips back toward your heels and fold forward. Rest your forehead down.", easy: "Hug a pillow under your chest and widen your knees." },
cobra: { n: "Cobra", hip: [110, 150], t: -36, c: 4, hd: -66, aL: [148, 155], aR: [144, 156], lL: [46, 153, 0], lR: [44, 154, 0], f: [180, 180],
  do: "Lie on your belly with hands under your shoulders. Lift your chest a little and keep your elbows bent.", easy: "Lift lower and rest on your forearms." },
downdog: { n: "Downward Dog", hip: [112, 90], t: 50, hd: 72, aL: [171, 153], aR: [167, 154], lL: [87, 151], lR: [83, 152],
  do: "Lift your hips up and back so you make an upside down V. Bend your knees and let your head hang.", easy: "Keep big bends in your knees, or rest in Child's Pose." },
seatfold: { n: "Seated Forward Fold", hip: [78, 148], t: -24, c: 6, hd: 6, aL: [142, 146], aR: [139, 147], lL: [144, 151, 0], lR: [142, 153, 0], f: [-80, -80],
  do: "Stretch your legs out and fold forward from your hips. Let your head relax.", easy: "Bend your knees and rest your chest on a pillow." },
butterfly: { n: "Butterfly", ...FR, hip: [120, 140], aL: [104, 124, 115, 145], aR: [136, 124, 125, 145], lL: [80, 147, 113, 154], lR: [160, 147, 127, 154], f: [0, 180],
  do: "Bring the soles of your feet together and let your knees fall open. Hold your feet.", easy: "Move your feet further away and sit on a pillow." },
twist: { n: "Lying Twist", side: 1, ...TOP, hip: [116, 98], t: -87, hd: -110, aL: [72, 58, 0], aR: [164, 58, 0], lL: [147, 112, 128, 138], lR: [151, 101, 137, 129], f: [100, 100],
  do: "Lie on your back, drop both knees to one side and open your arms wide.", easy: "Put a pillow under your knees." },
pigeon: { n: "Resting Pigeon", side: 1, hip: [98, 143], t: -6, c: 5, hd: 14, aL: [179, 154, 0], aR: [176, 155, 0], lL: [34, 154, 0], lR: [130, 150, 106, 155], f: [180, 0],
  do: "Bring one knee forward and stretch the other leg back. Fold over your front leg.", easy: "Do it on your back instead, with one ankle on the other knee." },
kneeschest: { n: "Knees to Chest", hip: [108, 150], t: 1, hd: 1, aL: [138, 128, 124, 122], aR: [136, 133, 118, 124], lL: [134, 126, 104, 126], lR: [131, 128, 100, 130], f: [200, 200],
  do: "Lie on your back and hug your knees in. Rock side to side if that feels nice.", easy: "Hug one knee at a time." },
puppy: { n: "Puppy", ...TAB, t: 40, hd: 22, aL: [168, 153, 0], aR: [165, 154, 0], do: "Keep your hips over your knees and walk your hands forward. Let your chest melt down.", easy: "Rest your forehead on a pillow." },
seatside: { n: "Seated Side Stretch", side: 1, ...SEAT, t: -72, hd: -62, aL: [148, 67], aR: [166, 152], do: "Sit tall, plant one hand beside you and reach the other arm up and over.", easy: "Sit on a chair and hold the seat." },
rest: { n: "Final Rest", ...TOP, hip: [120, 94], aL: [89, 91], aR: [151, 91, -1], lL: [104, 158, 0], lR: [136, 158, 0], f: [120, 60],
  do: "Lie on your back and let everything go heavy. There is nothing to do here.", easy: "Put a pillow under your knees and a blanket on top." }
};
})();
