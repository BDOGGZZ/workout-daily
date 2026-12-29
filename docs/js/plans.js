/* Guided workouts and lifting plans. A workout is [id, name, what it is for, rounds, moves]. */
(() => {
const C = window.CATS = {
  full: { n: "Full body", c: "#C4161C", ink: "#fff", r: 34 }, legs: { n: "Legs", c: "#1757B8", ink: "#fff", r: 34 }, upper: { n: "Upper body", c: "#F2B705", ink: "#17191C", r: 28 },
  core: { n: "Core", c: "#137A3F", ink: "#fff", r: 24 }, cardio: { n: "Cardio", c: "#23262B", ink: "#fff", r: 20 }, stretch: { n: "Stretch", c: "#5E6B78", ink: "#fff", r: 16 }, lift: { n: "Lifting", c: "#C4161C", ink: "#fff", r: 34 } };
const W = { full: [
  ["Starter", "New here? Begin with this one.", 2, "squat kneepushup bridge birddog jacks"], ["No equipment classic", "The basics, done well.", 3, "squat pushup lunge plank jacks"], ["Quick ten", "Short on time.", 2, "burpee squat climber pushup knees"], ["Strong all over", "Slower moves that build strength.", 3, "lunge pushup bridge pike deadbug superman"], ["The big one", "Bring water.", 4, "jumpsquat pushup climber lunge burpee plank"] ],
 legs: [["Leg day at home", "No weights needed.", 3, "squat lunge bridge calf wallsit"], ["Side to side", "Hips and balance.", 3, "sidelunge skaters bridge calf"], ["Jump higher", "Power for sports.", 3, "jumpsquat lunge calf skaters wallsit"], ["Burnout", "Your legs will know.", 4, "squat jumpsquat lunge wallsit sidelunge"]],
 upper: [["Push up builder", "Work up to your first ten.", 3, "kneepushup taps plank dip"], ["Arms and shoulders", "Just you and a chair.", 3, "pushup dip pike taps"], ["Posture fix", "For long days at a desk.", 3, "superman birddog taps kneepushup"], ["Push day", "Chest, shoulders, triceps.", 4, "pushup pike dip taps punches"]],
 core: [["Core basics", "Good form first.", 2, "deadbug plank bridge birddog"], ["Six minute core", "Fast and focused.", 2, "crunch plank legraise climber"], ["Strong back", "The half people skip.", 3, "superman birddog bridge plank"], ["Core crusher", "Slow and steady wins.", 3, "bicycle legraise plank climber deadbug crunch"]],
 cardio: [["Easy start", "Low impact, steady pace.", 2, "punches knees jacks kicks"], ["Fast feet", "Quick and light.", 3, "knees skaters kicks jacks"], ["Fighter rounds", "Hands up, keep moving.", 4, "punches knees punches burpee"], ["Sprint finish", "Short and hard.", 4, "burpee knees climber jacks skaters"]],
 stretch: [["After a workout", "Cool down and breathe.", 1, "s_fold s_lowlunge s_child s_cobra s_seatfold s_kneeschest"], ["Tight hips", "For athletes and desk sitters.", 1, "s_lowlunge s_pigeon s_butterfly s_twist s_kneeschest"], ["Loose shoulders", "Upper back and sides.", 1, "s_seatside s_puppy s_downdog s_child s_cobra"], ["Rest day reset", "Easy and slow.", 1, "s_child s_downdog s_lowlunge s_seatfold s_butterfly s_twist s_rest"]] };
window.WORKOUTS = Object.entries(W).flatMap(([k, l]) => l.map(([n, d, r, m], i) => ({ id: k + i, k, n, d, r, m: m.split(" ") })));
window.LEVELS = { easy: ["Easy", 25, 30], mid: ["Medium", 35, 25], hard: ["Hard", 45, 15] };
window.WARM = ["knees", "squat", "birddog"];
/* lifting: [move, sets, low reps, high reps] */
window.PLANS = [
 { id: "base", n: "Barbell basics", d: "Two days you alternate, three times a week. The best place to start in a gym.", days: [["Day A", [["bsquat", 3, 6, 8], ["bench", 3, 6, 8], ["row", 3, 8, 10], ["curl", 2, 10, 12]]], ["Day B", [["deadlift", 3, 5, 6], ["ohp", 3, 6, 8], ["pullup", 3, 4, 8], ["lateral", 2, 12, 15]]]] },
 { id: "db", n: "Dumbbells at home", d: "One pair of dumbbells covers all of it.", days: [["Day A", [["goblet", 3, 8, 12], ["floorpress", 3, 8, 12], ["dbrow", 3, 8, 12], ["curl", 2, 10, 15]]], ["Day B", [["dblunge", 3, 8, 12], ["dbpress", 3, 8, 12], ["dbrow", 3, 10, 12], ["lateral", 2, 12, 15]]]] },
 { id: "ppl", n: "Push, pull, legs", d: "Three different days once you know the lifts.", days: [["Push", [["bench", 4, 6, 8], ["ohp", 3, 6, 8], ["lateral", 3, 12, 15], ["dip", 3, 8, 12]]], ["Pull", [["deadlift", 3, 4, 6], ["pullup", 3, 4, 8], ["row", 3, 8, 10], ["curl", 3, 10, 12]]], ["Legs", [["bsquat", 4, 6, 8], ["rdl", 3, 8, 10], ["dblunge", 3, 8, 12], ["thrust", 3, 8, 12], ["calf", 3, 12, 20]]]] } ];
})();
