// written by tools/stories/build.py from tools/stories/process.py
export default {
 "name": "LeafDoc",
 "sub": "Smartphone leaf imager",
 "head": "A $50 leaf imager, used for 6,500+ captures",
 "nums": [
  [
   "6,500+",
   "captures in 8 months"
  ],
  [
   "< 3 s",
   "per leaf, down from 10"
  ]
 ],
 "layers": "<div class=\"layer\" id=\"short\"><ol><li><button data-n=\"1\"><img src=\"stories/t-leafdoc-need.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Problem</b><span>Outdoor light changes every picture</span></button></li><li><button data-n=\"2\"><img src=\"stories/t-leafdoc-idea.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Idea</b><span>A dark box with its own light</span></button></li><li><button data-n=\"4\"><img src=\"stories/t-leafdoc-boxes.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Iterations</b><span>Seven enclosures, each one tested</span></button></li><li><button data-n=\"8\"><img src=\"stories/t-leafdoc-field.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Result</b><span>6,500+ captures in 8 months</span></button></li></ol></div>\n<div class=\"layer\" id=\"light\"><div class=\"sheet\"><div class=\"same\"><figure><div class=\"shot\" id=\"lA\"><img src=\"stories/leaf.webp\" width=\"575\" height=\"152\" alt=\"A piece of corn leaf under changing light\"></div><figcaption id=\"lT\">In the sun</figcaption></figure><figure><div class=\"shot\"><img src=\"stories/leaf.webp\" width=\"575\" height=\"152\" alt=\"The same piece of corn leaf under steady light\"></div><figcaption>In the box</figcaption></figure></div></div></div>\n<div class=\"layer\" id=\"seven\"><figure class=\"print\"><div class=\"on zoom\"><img src=\"images/leafdoc-revisions.webp\" width=\"1044\" height=\"420\" alt=\"Seven black printed boxes in a row on a bench, from a large cube to the final one with a phone mount and a handle\"></div><figcaption id=\"sT\">Seven printed revisions</figcaption></figure><div class=\"picks\" role=\"group\" aria-label=\"Look at a box\"><button data-b=\"0\" aria-pressed=\"false\">1</button><button data-b=\"1\" aria-pressed=\"false\">2</button><button data-b=\"2\" aria-pressed=\"false\">3</button><button data-b=\"3\" aria-pressed=\"false\">4</button><button data-b=\"4\" aria-pressed=\"false\">5</button><button data-b=\"5\" aria-pressed=\"false\">6</button><button data-b=\"6\" aria-pressed=\"false\">7</button></div></div>\n<div class=\"layer\" id=\"stitch\"><div class=\"sheet\"><p class=\"hd\">Frames become one leaf</p><div class=\"join\"><img src=\"stories/leaf.webp\" width=\"575\" height=\"152\" alt=\"A corn leaf stitched from overlapping frames\"><i></i></div><p id=\"jT\"></p></div><div class=\"phones\"><img src=\"images/leafdoc-app-capture.webp\" width=\"274\" height=\"608\" alt=\"App screen: live camera view of the leaf with a green shutter button\"><img src=\"images/leafdoc-app-frames.webp\" width=\"324\" height=\"720\" alt=\"App screen: six frames and the stitched leaf\"><img src=\"images/leafdoc-app-ai.webp\" width=\"432\" height=\"960\" alt=\"App screen: health score 65 with a written description of the leaf\"></div></div>\n<div class=\"layer\" id=\"count\"><div class=\"fieldset\"><figure class=\"print\"><img src=\"images/leafdoc-device.webp\" width=\"900\" height=\"1199\" alt=\"A LeafDoc with a phone on top showing a gallery of leaf pictures\"></figure><div class=\"sheet\"><p class=\"huge\" id=\"cN\">6,500+</p><p>captures with two units in 8 months, more than 200 a week</p></div></div></div>",
 "steps": [
  {
   "scene": -1,
   "id": "short",
   "phase": "In short",
   "chap": "Summary",
   "title": "A $50 leaf imager, used for 6,500+ captures",
   "a": [
    "What it is",
    "A light box for a phone that gives every leaf the same light, for about $50."
   ],
   "b": [
    "What I did",
    "Designed the final enclosure, built the app and led 6 undergraduates."
   ],
   "kind": "Frames from the steps. <b>Pick one</b> to see it move"
  },
  {
   "scene": 0,
   "id": "need",
   "phase": "Define",
   "chap": "Need",
   "title": "The same leaf never looks the same",
   "a": [
    "The need",
    "A phone takes good pictures, but sun, shade and your hand change every one."
   ],
   "b": [
    "What it takes",
    "The same light every time, so that two pictures can be compared."
   ],
   "kind": "<b>Real leaf</b>, with simulated lighting"
  },
  {
   "scene": 1,
   "id": "idea",
   "phase": "Design",
   "chap": "Idea",
   "title": "A dark box with its own light",
   "a": [
    "The idea",
    "LEDs below a diffuser, the leaf between two halves, your own phone on top."
   ],
   "b": [
    "What it does",
    "Gives every leaf the same light, for about $50."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design. The leaf is an illustration"
  },
  {
   "scene": 4,
   "id": "rollers",
   "phase": "Design",
   "chap": "Rollers",
   "title": "Rollers hold the leaf flat",
   "a": [
    "What I did",
    "Used contoured rollers that flatten and center the leaf while you pull it through."
   ],
   "b": [
    "What it did",
    "Cut a leaf from 10 seconds to under 3, across 1,000 leaves."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design, cut open. The leaf is an illustration"
  },
  {
   "scene": 2,
   "id": "boxes",
   "phase": "Iterate",
   "chap": "7 boxes",
   "title": "Seven enclosures, each one tested",
   "a": [
    "What I did",
    "Led 6 undergraduates, whose ideas shaped the first versions, and designed the final one."
   ],
   "b": [
    "What we tested",
    "Light leaks and phone fit. The first ones were too bulky and let light in."
   ],
   "kind": "<b>Real photo</b> of the seven printed revisions"
  },
  {
   "scene": 5,
   "id": "system",
   "phase": "Build",
   "chap": "System",
   "title": "What’s in the box",
   "a": [
    "What’s in it",
    "Two printed halves, rollers, a diffuser over the LEDs, a phone mount and a handle."
   ],
   "b": [
    "What it does",
    "A squeeze opens it, and the phone always sits at the same height."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design"
  },
  {
   "scene": 6,
   "id": "app",
   "phase": "Build",
   "chap": "App",
   "title": "The app joins the pictures",
   "a": [
    "What I did",
    "Built the Android app that takes overlapping frames and joins them."
   ],
   "b": [
    "What it does",
    "Turns them into one long picture. An AI suggests a health score and a possible disease."
   ],
   "kind": "<b>Real output</b> and screens of the app"
  },
  {
   "scene": 3,
   "id": "leak",
   "phase": "Test",
   "chap": "Light test",
   "title": "Dark room or direct sun",
   "a": [
    "The test",
    "Photograph in a darkened room, then in direct sun."
   ],
   "b": [
    "What it showed",
    "Brightness now varies by 5% between the two, down from 10%."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design, cut open. Light is drawn"
  },
  {
   "scene": 7,
   "id": "field",
   "phase": "Use",
   "chap": "Field",
   "title": "Eight months in the field",
   "a": [
    "What I did",
    "Trained the researchers who used it in a Purdue–DARPA study."
   ],
   "b": [
    "What it did",
    "Two units took 6,500+ captures, more than 200 a week."
   ],
   "kind": "<b>Reported result</b>"
  }
 ]
};
