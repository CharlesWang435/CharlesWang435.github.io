// written by tools/stories/build.py from tools/stories/process.py
export default {
 "name": "FluoroScan",
 "sub": "Leaf fluorescence imager, prototype",
 "head": "A leaf fluorescence imager, built for $2,000",
 "nums": [
  [
   "$2,000",
   "against $20,000+ commercial"
  ],
  [
   "12",
   "LED boards, aimed at the leaf"
  ]
 ],
 "layers": "<div class=\"layer\" id=\"short\"><ol><li><button data-n=\"1\"><img src=\"stories/t-fluoroscan-question.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Problem</b><span>Commercial imagers cost $20,000+</span></button></li><li><button data-n=\"3\"><img src=\"stories/t-fluoroscan-ring.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Design</b><span>Twelve LED boards, all aimed at the leaf</span></button></li><li><button data-n=\"6\"><img src=\"stories/t-fluoroscan-images.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Result</b><span>It images the glow, for $2,000</span></button></li><li><button data-n=\"8\"><img src=\"stories/t-fluoroscan-field.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Decision</b><span>Ruled out field use</span></button></li></ol></div>\n<div class=\"layer\" id=\"price\"><div class=\"sheet slim\"><p class=\"hd\">Cost of one imager</p><div class=\"bars\"><p>Commercial</p><div><i id=\"bA\"></i><b>$20,000+</b></div><p>FluoroScan</p><div><i id=\"bB\"></i><b>$2,000</b></div></div></div></div>\n<div class=\"layer\" id=\"leds\"><div class=\"trio\"><figure class=\"print\"><img src=\"images/fluoroscan-leds.webp\" width=\"302\" height=\"270\" alt=\"A round black plate with a ring of star-shaped LED boards and a camera hole in the middle\"><figcaption>The ring, seen from the leaf</figcaption></figure><figure class=\"print\"><img src=\"images/fluoroscan-led-board.webp\" width=\"247\" height=\"214\" alt=\"One star-shaped LED board with blue and yellow wires soldered to it\"><figcaption>One board, soldered</figcaption></figure><figure class=\"print\"><img src=\"images/fluoroscan-cad.webp\" width=\"434\" height=\"218\" alt=\"CAD of a twelve-sided mount whose faces slope toward the center\"><figcaption>The tilted mount in CAD</figcaption></figure></div></div>\n<div class=\"layer\" id=\"clock\"><div class=\"sheet\"><svg viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"Timing drawing: the flash turns on, the leaf's glow rises to its peak, and the shutter opens while it is there\"><g font-size=\"19\" font-weight=\"600\" fill=\"#17221c\"><text x=\"10\" y=\"72\">Flash</text><text x=\"10\" y=\"172\">Glow</text><text x=\"10\" y=\"272\">Shutter</text></g><g fill=\"none\" stroke-width=\"4\" stroke-linejoin=\"round\"><path d=\"M110 84H300V40H560V84H740\" stroke=\"#2653c9\"/><path d=\"M110 184H300C330 184 345 132 400 130H560C580 170 640 183 740 184\" stroke=\"#b9231a\"/><path d=\"M110 284H430V240H520V284H740\" stroke=\"#17221c\"/></g><rect x=\"430\" y=\"24\" width=\"90\" height=\"272\" fill=\"#ffd873\" opacity=\".45\"/><text x=\"475\" y=\"318\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"600\" fill=\"#17221c\">The picture</text><path id=\"now\" d=\"M110 20V300\" stroke=\"#1f6b3a\" stroke-width=\"3\"/></svg></div></div>\n<div class=\"layer\" id=\"wipes\"><figure class=\"print\"><div class=\"wipe\"><img src=\"stories/fluo-color.webp\" width=\"504\" height=\"436\" alt=\"A round green leaf with brown spots, in color\"><img src=\"stories/fluo-glow.webp\" width=\"504\" height=\"436\" alt=\"The same leaf as a gray picture of its red glow. The spots are dark.\"><input type=\"range\" min=\"0\" max=\"100\" value=\"50\" aria-label=\"Compare color and glow\"></div><div class=\"ends\"><span>Color</span><span>Glow</span></div></figure></div>\n<div class=\"layer\" id=\"warm\"><div class=\"sheet\"><svg viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"Drawing: the LED's light should stay level but drifts away from it as the LED warms up\"><path d=\"M90 30V280H730\" fill=\"none\" stroke=\"#55584f\" stroke-width=\"2\"/><path d=\"M90 90H730\" stroke=\"#1f6b3a\" stroke-width=\"4\" stroke-dasharray=\"10 8\"/><path id=\"dr\" d=\"M90 90C180 92 240 150 400 178S640 198 730 200\" fill=\"none\" stroke=\"#b9231a\" stroke-width=\"5\" pathLength=\"1\" stroke-dasharray=\"1 1\"/><g font-size=\"19\" font-weight=\"600\"><text x=\"730\" y=\"76\" text-anchor=\"end\" fill=\"#1f6b3a\">The light we needed</text><text x=\"730\" y=\"236\" text-anchor=\"end\" fill=\"#b9231a\">The light as it warmed up</text><text x=\"410\" y=\"312\" text-anchor=\"middle\" fill=\"#17221c\">Time the LEDs are on</text><text x=\"100\" y=\"24\" fill=\"#17221c\">Brightness</text></g></svg></div></div>\n<div class=\"layer\" id=\"walk\"><div class=\"sheet\"><p class=\"hd\">Three leaves in a row</p><div class=\"wait3\"><div><p>Rest in the dark</p><i><u></u></i><b>Measure</b></div><div><p>Rest in the dark</p><i><u></u></i><b>Measure</b></div><div><p>Rest in the dark</p><i><u></u></i><b>Measure</b></div></div><p>A field has thousands.</p></div></div>",
 "steps": [
  {
   "scene": -1,
   "id": "short",
   "phase": "In short",
   "chap": "Summary",
   "title": "A leaf fluorescence imager, built for $2,000",
   "a": [
    "What it is",
    "A bench imager that sees a leaf’s glow, which changes with stress before the color does."
   ],
   "b": [
    "What I did",
    "Designed the LED layout and led 2 graduate students."
   ],
   "kind": "Frames from the steps. <b>Pick one</b> to see it move"
  },
  {
   "scene": 0,
   "id": "question",
   "phase": "Define",
   "chap": "Question",
   "title": "Could a lab build one for $2,000?",
   "a": [
    "The need",
    "A stressed leaf changes how it glows before it changes color. Commercial imagers that see this cost $20,000+."
   ],
   "b": [
    "The question",
    "What can a lab build for a tenth of that?"
   ],
   "kind": "<b>Reported</b> build cost, against the price of commercial imagers"
  },
  {
   "scene": 1,
   "id": "glow",
   "phase": "Design",
   "chap": "Optics",
   "title": "Blue in, red out",
   "a": [
    "How it works",
    "Blue light makes the leaf glow a faint red, and the blue is far brighter than the glow."
   ],
   "b": [
    "What the filter does",
    "Lets the red through to the camera and blocks the blue."
   ],
   "kind": "<b>3D model made from photos</b>, sizes estimated, cut open. Light is drawn"
  },
  {
   "scene": 2,
   "id": "ring",
   "phase": "Design",
   "chap": "LED ring",
   "title": "Twelve boards, all aimed at the leaf",
   "a": [
    "What I did",
    "Arranged the LEDs in a ring and calculated the angle that aims each board at the leaf."
   ],
   "b": [
    "What it does",
    "Lights the leaf evenly. Uneven light would look like a difference in the leaf."
   ],
   "kind": "<b>Real photos</b> and CAD of the light ring"
  },
  {
   "scene": 4,
   "id": "timing",
   "phase": "Design",
   "chap": "Timing",
   "title": "Flash and camera on one clock",
   "a": [
    "The need",
    "A strong flash brings the glow to its peak only for a moment."
   ],
   "b": [
    "What we did",
    "Ran flash and shutter in one timed sequence, to catch that moment."
   ],
   "kind": "<b>Illustration</b> of the sequence, not to scale"
  },
  {
   "scene": 3,
   "id": "system",
   "phase": "Build",
   "chap": "Build",
   "title": "A sealed box around it",
   "a": [
    "What I did",
    "Led 2 graduate students in building it, as an undergraduate."
   ],
   "b": [
    "What it does",
    "Keeps the room’s light out, while lights, filter and camera look down on the leaf."
   ],
   "kind": "<b>3D model made from photos</b>, sizes estimated"
  },
  {
   "scene": 5,
   "id": "images",
   "phase": "Test",
   "chap": "Pictures",
   "title": "It images the glow",
   "a": [
    "What it shows",
    "Color on one side, glow on the other. Drag across the leaf to compare."
   ],
   "b": [
    "Not reached",
    "Measuring photosynthetic efficiency was the goal. We stopped before that."
   ],
   "kind": "<b>Real pictures</b> from FluoroScan"
  },
  {
   "scene": 6,
   "id": "drift",
   "phase": "Diagnose",
   "chap": "Drift",
   "title": "The LEDs drifted as they warmed up",
   "a": [
    "What went wrong",
    "The light drifted, and a change in the lamp looks just like a change in the plant."
   ],
   "b": [
    "What I found",
    "Traced it to the LEDs warming up."
   ],
   "kind": "<b>Illustration</b>. The curve’s shape is not recorded data"
  },
  {
   "scene": 7,
   "id": "field",
   "phase": "Decide",
   "chap": "Field use",
   "title": "Why it stayed on the bench",
   "a": [
    "What stopped it",
    "Every leaf has to rest in the dark first. A better box doesn’t shorten that."
   ],
   "b": [
    "What we decided",
    "Ruled out field use and stopped there."
   ],
   "kind": "<b>Illustration</b>, not to scale"
  }
 ]
};
