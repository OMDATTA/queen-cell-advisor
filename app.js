const h = React.createElement;
const tracks = [
  {name: "Guided listening", file: "story.mp3", time: "0:40",
   note: "Hear five seconds of hive sound, followed by a narrated explanation of the results."},
  {name: "Hive recording", file: "hive.wav", time: "1:00",
   note: "The classifier measures 64 frequency bands in each five-second clip. The queen’s status in this recording is unknown."}
];

function Player() {
  const [index, select] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const track = tracks[index];
  return h(React.Fragment, null,
    h("div", {className:"tracks"}, tracks.map((t, i) =>
      h("button", {key:t.file, "aria-pressed":index === i,
        onClick:() => { if (index !== i) { select(i); setProgress(0); } }
      }, "0" + (i+1) + "  " + t.name, h("span", null, t.time)))),
    h("div", {className:"sound"},
      h("div", {className:"wave", "aria-hidden":true},
        waves[index].map((height, i) => h("i", {key:i, style:{
          height:height+"%", opacity:i < progress * waves[index].length ? 1 : 0.65
        }}))),
      h("audio", {key:track.file, controls:true, preload:"metadata", src:track.file,
        "aria-label":track.name, onTimeUpdate:e => setProgress(e.target.currentTime/e.target.duration || 0)}),
      h("p", {"aria-live":"polite"}, track.note, " ",
        h("a", {href:track.file, target:"_blank", rel:"noopener"}, "Open audio ↗"))));
}
ReactDOM.createRoot(document.getElementById("player")).render(h(Player));
