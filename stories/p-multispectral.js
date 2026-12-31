// written by tools/stories/build.py from tools/stories/process.py
export default {
 "name": "Multispectral imager",
 "sub": "Handheld leaf imager",
 "head": "Restored in 8 weeks, and 30% smaller",
 "nums": [
  [
   "30%",
   "less volume than the old imager and its box"
  ],
  [
   "2x",
   "scan area after my second redesign"
  ]
 ],
 "layers": "<div class=\"layer\" id=\"short\"><ol><li><button data-n=\"2\"><img src=\"stories/t-multispectral-original.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Problem</b><span>Broken, with a second box on a cable</span></button></li><li><button data-n=\"5\"><img src=\"stories/t-multispectral-rebuild.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Rebuild</b><span>Working again after 8 weeks</span></button></li><li><button data-n=\"6\"><img src=\"stories/t-multispectral-redesign.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Redesign</b><span>All electronics moved inside</span></button></li><li><button data-n=\"7\"><img src=\"stories/t-multispectral-compare.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Result</b><span>30% less volume</span></button></li></ol></div>\n<div class=\"layer\" id=\"cad\"><figure class=\"print small\"><div class=\"on\"><img src=\"images/multispectral-cad.webp\" width=\"361\" height=\"380\" alt=\"CAD of the original imager: a tapered black body with a pistol grip, and a round connector on a slanted port at the top\"><span class=\"pin hot\" style=\"left:62%;top:7%\">Cable to the control box</span></div><figcaption>The assembly I started from.</figcaption></figure></div>\n<div class=\"layer\" id=\"mos\"><div class=\"sheet\"><svg viewBox=\"0 0 760 380\" role=\"img\" aria-label=\"Raspberry Pi pins switch six MOSFETs, one for each band of LEDs\"><g font-size=\"18\" font-weight=\"600\" fill=\"#17221c\"><rect x=\"14\" y=\"30\" width=\"138\" height=\"320\" rx=\"8\" fill=\"#1f6a41\"/><text x=\"83\" y=\"184\" fill=\"#fff\" text-anchor=\"middle\">Raspberry</text><text x=\"83\" y=\"206\" fill=\"#fff\" text-anchor=\"middle\">Pi</text><text x=\"292\" y=\"22\" text-anchor=\"middle\">MOSFETs</text><text x=\"560\" y=\"22\" text-anchor=\"middle\">LED board</text><g class=\"band\" data-b=\"0\" style=\"--c:#5b7be0\"><path class=\"pin1\" d=\"M152 58H262\"/><rect x=\"262\" y=\"41\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 58H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"47\" r=\"8\"/><circle cx=\"457\" cy=\"47\" r=\"8\"/><circle cx=\"486\" cy=\"47\" r=\"8\"/><circle cx=\"515\" cy=\"47\" r=\"8\"/><circle cx=\"544\" cy=\"47\" r=\"8\"/><circle cx=\"573\" cy=\"47\" r=\"8\"/><circle cx=\"602\" cy=\"47\" r=\"8\"/><circle cx=\"631\" cy=\"47\" r=\"8\"/><circle cx=\"660\" cy=\"47\" r=\"8\"/><circle cx=\"689\" cy=\"47\" r=\"8\"/><circle cx=\"428\" cy=\"69\" r=\"8\"/><circle cx=\"457\" cy=\"69\" r=\"8\"/><circle cx=\"486\" cy=\"69\" r=\"8\"/><circle cx=\"515\" cy=\"69\" r=\"8\"/><circle cx=\"544\" cy=\"69\" r=\"8\"/><circle cx=\"573\" cy=\"69\" r=\"8\"/><circle cx=\"602\" cy=\"69\" r=\"8\"/><circle cx=\"631\" cy=\"69\" r=\"8\"/><circle cx=\"660\" cy=\"69\" r=\"8\"/><circle cx=\"689\" cy=\"69\" r=\"8\"/></g></g><g class=\"band\" data-b=\"1\" style=\"--c:#2f9e6e\"><path class=\"pin1\" d=\"M152 111H262\"/><rect x=\"262\" y=\"94\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 111H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"100\" r=\"8\"/><circle cx=\"457\" cy=\"100\" r=\"8\"/><circle cx=\"486\" cy=\"100\" r=\"8\"/><circle cx=\"515\" cy=\"100\" r=\"8\"/><circle cx=\"544\" cy=\"100\" r=\"8\"/><circle cx=\"573\" cy=\"100\" r=\"8\"/><circle cx=\"602\" cy=\"100\" r=\"8\"/><circle cx=\"631\" cy=\"100\" r=\"8\"/><circle cx=\"660\" cy=\"100\" r=\"8\"/><circle cx=\"689\" cy=\"100\" r=\"8\"/><circle cx=\"428\" cy=\"122\" r=\"8\"/><circle cx=\"457\" cy=\"122\" r=\"8\"/><circle cx=\"486\" cy=\"122\" r=\"8\"/><circle cx=\"515\" cy=\"122\" r=\"8\"/><circle cx=\"544\" cy=\"122\" r=\"8\"/><circle cx=\"573\" cy=\"122\" r=\"8\"/><circle cx=\"602\" cy=\"122\" r=\"8\"/><circle cx=\"631\" cy=\"122\" r=\"8\"/><circle cx=\"660\" cy=\"122\" r=\"8\"/><circle cx=\"689\" cy=\"122\" r=\"8\"/></g></g><g class=\"band\" data-b=\"2\" style=\"--c:#c8a21c\"><path class=\"pin1\" d=\"M152 164H262\"/><rect x=\"262\" y=\"147\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 164H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"153\" r=\"8\"/><circle cx=\"457\" cy=\"153\" r=\"8\"/><circle cx=\"486\" cy=\"153\" r=\"8\"/><circle cx=\"515\" cy=\"153\" r=\"8\"/><circle cx=\"544\" cy=\"153\" r=\"8\"/><circle cx=\"573\" cy=\"153\" r=\"8\"/><circle cx=\"602\" cy=\"153\" r=\"8\"/><circle cx=\"631\" cy=\"153\" r=\"8\"/><circle cx=\"660\" cy=\"153\" r=\"8\"/><circle cx=\"689\" cy=\"153\" r=\"8\"/><circle cx=\"428\" cy=\"175\" r=\"8\"/><circle cx=\"457\" cy=\"175\" r=\"8\"/><circle cx=\"486\" cy=\"175\" r=\"8\"/><circle cx=\"515\" cy=\"175\" r=\"8\"/><circle cx=\"544\" cy=\"175\" r=\"8\"/><circle cx=\"573\" cy=\"175\" r=\"8\"/><circle cx=\"602\" cy=\"175\" r=\"8\"/><circle cx=\"631\" cy=\"175\" r=\"8\"/><circle cx=\"660\" cy=\"175\" r=\"8\"/><circle cx=\"689\" cy=\"175\" r=\"8\"/></g></g><g class=\"band\" data-b=\"3\" style=\"--c:#d9702b\"><path class=\"pin1\" d=\"M152 217H262\"/><rect x=\"262\" y=\"200\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 217H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"206\" r=\"8\"/><circle cx=\"457\" cy=\"206\" r=\"8\"/><circle cx=\"486\" cy=\"206\" r=\"8\"/><circle cx=\"515\" cy=\"206\" r=\"8\"/><circle cx=\"544\" cy=\"206\" r=\"8\"/><circle cx=\"573\" cy=\"206\" r=\"8\"/><circle cx=\"602\" cy=\"206\" r=\"8\"/><circle cx=\"631\" cy=\"206\" r=\"8\"/><circle cx=\"660\" cy=\"206\" r=\"8\"/><circle cx=\"689\" cy=\"206\" r=\"8\"/><circle cx=\"428\" cy=\"228\" r=\"8\"/><circle cx=\"457\" cy=\"228\" r=\"8\"/><circle cx=\"486\" cy=\"228\" r=\"8\"/><circle cx=\"515\" cy=\"228\" r=\"8\"/><circle cx=\"544\" cy=\"228\" r=\"8\"/><circle cx=\"573\" cy=\"228\" r=\"8\"/><circle cx=\"602\" cy=\"228\" r=\"8\"/><circle cx=\"631\" cy=\"228\" r=\"8\"/><circle cx=\"660\" cy=\"228\" r=\"8\"/><circle cx=\"689\" cy=\"228\" r=\"8\"/></g></g><g class=\"band\" data-b=\"4\" style=\"--c:#b93434\"><path class=\"pin1\" d=\"M152 270H262\"/><rect x=\"262\" y=\"253\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 270H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"259\" r=\"8\"/><circle cx=\"457\" cy=\"259\" r=\"8\"/><circle cx=\"486\" cy=\"259\" r=\"8\"/><circle cx=\"515\" cy=\"259\" r=\"8\"/><circle cx=\"544\" cy=\"259\" r=\"8\"/><circle cx=\"573\" cy=\"259\" r=\"8\"/><circle cx=\"602\" cy=\"259\" r=\"8\"/><circle cx=\"631\" cy=\"259\" r=\"8\"/><circle cx=\"660\" cy=\"259\" r=\"8\"/><circle cx=\"689\" cy=\"259\" r=\"8\"/><circle cx=\"428\" cy=\"281\" r=\"8\"/><circle cx=\"457\" cy=\"281\" r=\"8\"/><circle cx=\"486\" cy=\"281\" r=\"8\"/><circle cx=\"515\" cy=\"281\" r=\"8\"/><circle cx=\"544\" cy=\"281\" r=\"8\"/><circle cx=\"573\" cy=\"281\" r=\"8\"/><circle cx=\"602\" cy=\"281\" r=\"8\"/><circle cx=\"631\" cy=\"281\" r=\"8\"/><circle cx=\"660\" cy=\"281\" r=\"8\"/><circle cx=\"689\" cy=\"281\" r=\"8\"/></g></g><g class=\"band\" data-b=\"5\" style=\"--c:#7a3f8f\"><path class=\"pin1\" d=\"M152 323H262\"/><rect x=\"262\" y=\"306\" width=\"60\" height=\"34\" rx=\"5\"/><path class=\"amp\" d=\"M322 323H412\"/><g class=\"leds\"><circle cx=\"428\" cy=\"312\" r=\"8\"/><circle cx=\"457\" cy=\"312\" r=\"8\"/><circle cx=\"486\" cy=\"312\" r=\"8\"/><circle cx=\"515\" cy=\"312\" r=\"8\"/><circle cx=\"544\" cy=\"312\" r=\"8\"/><circle cx=\"573\" cy=\"312\" r=\"8\"/><circle cx=\"602\" cy=\"312\" r=\"8\"/><circle cx=\"631\" cy=\"312\" r=\"8\"/><circle cx=\"660\" cy=\"312\" r=\"8\"/><circle cx=\"689\" cy=\"312\" r=\"8\"/><circle cx=\"428\" cy=\"334\" r=\"8\"/><circle cx=\"457\" cy=\"334\" r=\"8\"/><circle cx=\"486\" cy=\"334\" r=\"8\"/><circle cx=\"515\" cy=\"334\" r=\"8\"/><circle cx=\"544\" cy=\"334\" r=\"8\"/><circle cx=\"573\" cy=\"334\" r=\"8\"/><circle cx=\"602\" cy=\"334\" r=\"8\"/><circle cx=\"631\" cy=\"334\" r=\"8\"/><circle cx=\"660\" cy=\"334\" r=\"8\"/><circle cx=\"689\" cy=\"334\" r=\"8\"/></g></g><text x=\"207\" y=\"372\" text-anchor=\"middle\" font-size=\"16\" fill=\"#55584f\">Small signal</text><text x=\"372\" y=\"372\" text-anchor=\"middle\" font-size=\"16\" fill=\"#55584f\">LED current</text></g></svg><div class=\"picks\" role=\"group\" aria-label=\"Choose a band\"><button data-b=\"0\" aria-pressed=\"false\">Band 1</button><button data-b=\"1\" aria-pressed=\"false\">Band 2</button><button data-b=\"2\" aria-pressed=\"false\">Band 3</button><button data-b=\"3\" aria-pressed=\"false\">Band 4</button><button data-b=\"4\" aria-pressed=\"false\">Band 5</button><button data-b=\"5\" aria-pressed=\"false\">Band 6</button></div></div></div>\n<div class=\"layer\" id=\"pairs\"><div class=\"pair\"><figure class=\"print\"><img src=\"images/multispectral-cad.webp\" width=\"361\" height=\"380\" alt=\"CAD of the original imager with a cable connector on top\"><figcaption><b>Original.</b> Control box outside, on a cable.</figcaption></figure><figure class=\"print\"><img src=\"images/multispectral-device-full.webp\" width=\"1600\" height=\"1406\" alt=\"Photo of the rebuilt imager: a wide black box with a leaf logo at the top left, a tapered body, a white grip and a trigger\"><figcaption><b>Rebuilt.</b> Electronics in the box at the top left.</figcaption></figure></div></div>\n<div class=\"layer\" id=\"cap\"><figure class=\"print small\"><img src=\"images/multispectral-capture.webp\" width=\"405\" height=\"251\" alt=\"A leaf in false color, dark green on a pale green background, with its fine veins visible\"><figcaption>One leaf, 0.04 mm per pixel.</figcaption></figure></div>\n<div class=\"layer\" id=\"dual\"><div class=\"sheet slim\"><svg viewBox=\"0 0 560 320\" role=\"img\" aria-label=\"One light board scans one area. Two boards scan twice the area.\"><g font-size=\"20\" font-weight=\"600\" fill=\"#17221c\"><rect x=\"30\" y=\"40\" width=\"190\" height=\"190\" rx=\"6\" fill=\"#1f6a41\"/><text x=\"125\" y=\"262\" text-anchor=\"middle\">One 6-band board</text><g id=\"two\"><rect x=\"300\" y=\"40\" width=\"112\" height=\"190\" rx=\"6\" fill=\"#1f6a41\"/><rect x=\"422\" y=\"40\" width=\"112\" height=\"190\" rx=\"6\" fill=\"#1f6a41\"/><text x=\"417\" y=\"262\" text-anchor=\"middle\">Two 6-band boards</text></g><rect id=\"s1\" x=\"30\" y=\"40\" width=\"190\" height=\"8\" fill=\"#ffd873\"/><g id=\"s2\"></g></g><text x=\"125\" y=\"292\" text-anchor=\"middle\" font-size=\"18\" fill=\"#55584f\">Scan area: 1</text><text x=\"417\" y=\"292\" text-anchor=\"middle\" font-size=\"18\" fill=\"#55584f\">Scan area: 2</text></svg></div></div>",
 "steps": [
  {
   "scene": -1,
   "id": "short",
   "phase": "In short",
   "chap": "Summary",
   "title": "Restored in 8 weeks, and 30% smaller",
   "a": [
    "What it is",
    "A handheld imager that photographs a leaf in six colors of light."
   ],
   "b": [
    "What I did",
    "Restored it in 8 weeks and moved its electronics inside."
   ],
   "kind": "Frames from the steps. <b>Pick one</b> to see it move"
  },
  {
   "scene": 0,
   "id": "start",
   "phase": "Define",
   "chap": "Start",
   "title": "Only a CAD file to go on",
   "a": [
    "The problem",
    "The lab’s imager didn’t work, and its only record was a SolidWorks assembly."
   ],
   "b": [
    "What I did",
    "Traced every subsystem and wrote down what it did, before I changed anything."
   ],
   "kind": "<b>Original CAD</b> of the lab’s imager, label added"
  },
  {
   "scene": 1,
   "id": "original",
   "phase": "Define",
   "chap": "Original",
   "title": "The electronics hung on a cable",
   "a": [
    "The problem",
    "The Raspberry Pi, driver board and power converter sat in a separate box."
   ],
   "b": [
    "What it meant",
    "A second box to carry, and a cable to look after."
   ],
   "kind": "<b>Simplified 3D model</b>. Its top is estimated from photos. The control box is drawn, not its real shape"
  },
  {
   "scene": 2,
   "id": "light",
   "phase": "Understand",
   "chap": "Optics",
   "title": "Light goes through the leaf",
   "a": [
    "How it works",
    "The LED board shines up through the leaf, and a camera looks down from above."
   ],
   "b": [
    "What it does",
    "The closed chamber blocks the room’s light, so every picture is lit the same way."
   ],
   "kind": "<b>Simplified 3D model</b>. Its top is estimated from photos, cut open. Light is drawn"
  },
  {
   "scene": 3,
   "id": "bands",
   "phase": "Rebuild",
   "chap": "Electronics",
   "title": "One leaf, six colors of light",
   "a": [
    "What I did",
    "Soldered the board: 120 LEDs in six bands, each band switched by a MOSFET."
   ],
   "b": [
    "What it does",
    "Lets a small signal from the Raspberry Pi switch a whole band."
   ],
   "kind": "<b>Illustration</b> of the principle. Colors only tell the bands apart"
  },
  {
   "scene": 4,
   "id": "rebuild",
   "phase": "Rebuild",
   "chap": "Parts",
   "title": "More than 20 printed parts",
   "a": [
    "What I did",
    "3D-printed every part from the CAD and assembled the imager."
   ],
   "b": [
    "What it did",
    "It worked again after 8 weeks, with the rebuild documented for the next lab member."
   ],
   "kind": "<b>Simplified 3D model</b>. Its top is estimated from photos"
  },
  {
   "scene": 5,
   "id": "redesign",
   "phase": "Redesign",
   "chap": "New top",
   "title": "Move the box inside",
   "a": [
    "What I did",
    "Designed a new top that holds the Pi, the driver board and the converter."
   ],
   "b": [
    "What it did",
    "One supply comes in. The control box and its cable are gone."
   ],
   "kind": "<b>Simplified 3D model</b>. Its top is estimated from photos. The control box is drawn"
  },
  {
   "scene": 6,
   "id": "compare",
   "phase": "Test",
   "chap": "Volume",
   "title": "Before and after",
   "a": [
    "What it did",
    "Cut the volume by 30%, against the old imager and its control box together."
   ],
   "b": [
    "What stayed",
    "The body below the metal plate is the original design."
   ],
   "kind": "<b>Original CAD</b> beside a <b>real photo</b> of the rebuilt imager"
  },
  {
   "scene": 7,
   "id": "capture",
   "phase": "Test",
   "chap": "Pictures",
   "title": "Sharp enough to see the small veins",
   "a": [
    "What I did",
    "Later took 400+ field scans with the imager, at 0.04 mm per pixel."
   ],
   "b": [
    "What it did",
    "A co-researcher’s model trained on them reached 90% accuracy, in a paper I co-authored."
   ],
   "kind": "<b>Real capture</b>, shown in false color"
  },
  {
   "scene": 8,
   "id": "double",
   "phase": "Upgrade",
   "chap": "Scan area",
   "title": "Then twice the scan area",
   "a": [
    "What I did",
    "Redesigned it with a dual 6-band light board."
   ],
   "b": [
    "What it did",
    "Doubled scan area and throughput."
   ],
   "kind": "<b>Illustration</b>. The board layout is not shown"
  }
 ]
};
