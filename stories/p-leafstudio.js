// written by tools/stories/build.py from tools/stories/process.py
export default {
 "name": "LeafStudio",
 "sub": "Follow-up to LeafDoc, in design",
 "head": "A light box for leaves too wide for rollers",
 "nums": [
  [
   "14",
   "revisions so far"
  ],
  [
   "3",
   "print failures, each fixed in the design"
  ]
 ],
 "layers": "<div class=\"layer\" id=\"short\"><ol><li><button data-n=\"1\"><img src=\"stories/t-leafstudio-why.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Need</b><span>Wide leaves don’t fit LeafDoc’s rollers</span></button></li><li><button data-n=\"2\"><img src=\"stories/t-leafstudio-squeeze.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Mechanism</b><span>One squeeze opens both halves</span></button></li><li><button data-n=\"4\"><img src=\"stories/t-leafstudio-crack.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Faults</b><span>Three print failures, fixed in the design</span></button></li><li><button data-n=\"8\"><img src=\"stories/t-leafstudio-system.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Next</b><span>Print the current design and test it</span></button></li></ol></div>\n<div class=\"layer\" id=\"lat\"><div class=\"sheet\"><svg viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"Before: the hook sits above the spring's line and the trigger twists. After: both are on one line and it stays straight.\"><g id=\"latA\"><g class=\"tw\"><rect x=\"70\" y=\"60\" width=\"60\" height=\"210\" rx=\"8\" fill=\"#2b2f33\"/><rect x=\"130\" y=\"82\" width=\"46\" height=\"18\" fill=\"#b9231a\"/></g><rect x=\"190\" y=\"66\" width=\"40\" height=\"50\" rx=\"4\" fill=\"#8b8e91\"/><path d=\"M130 200l14 -12 14 24 14 -24 14 24 14 -24 14 24 16 -12h30\" fill=\"none\" stroke=\"#5a5e64\" stroke-width=\"5\"/><rect x=\"258\" y=\"50\" width=\"42\" height=\"230\" rx=\"8\" fill=\"#55584f\"/><path d=\"M30 91H320M30 200H320\" stroke=\"#b9231a\" stroke-width=\"2\" stroke-dasharray=\"7 6\"/></g><g id=\"latB\"><rect x=\"470\" y=\"60\" width=\"60\" height=\"210\" rx=\"8\" fill=\"#2b2f33\"/><rect x=\"530\" y=\"191\" width=\"46\" height=\"18\" fill=\"#1f6b3a\"/><rect x=\"590\" y=\"175\" width=\"40\" height=\"50\" rx=\"4\" fill=\"#8b8e91\"/><rect x=\"584\" y=\"168\" width=\"10\" height=\"64\" rx=\"2\" fill=\"#1f6b3a\"/><rect x=\"658\" y=\"50\" width=\"42\" height=\"230\" rx=\"8\" fill=\"#55584f\"/><path d=\"M430 200H720\" stroke=\"#1f6b3a\" stroke-width=\"2\" stroke-dasharray=\"7 6\"/></g><g font-size=\"19\" font-weight=\"600\" fill=\"#17221c\"><text x=\"185\" y=\"30\" text-anchor=\"middle\">Before: two lines</text><text x=\"585\" y=\"30\" text-anchor=\"middle\">After: one line</text><text x=\"185\" y=\"314\" text-anchor=\"middle\" fill=\"#b9231a\">The load twists the trigger</text><text x=\"585\" y=\"314\" text-anchor=\"middle\" fill=\"#1f6b3a\">The load pulls straight</text></g></svg></div></div>\n<div class=\"layer\" id=\"cra\"><div class=\"sheet\"><svg viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"Before: a crack runs out of a hole with thin walls. After: the hole has a thick ring and the corner a radius.\"><g><path d=\"M90 60H200V130H290V250H90Z\" fill=\"#2b2f33\"/><circle cx=\"256\" cy=\"158\" r=\"17\" fill=\"#fdfaf3\"/><path id=\"ck\" d=\"M262 142L272 134 270 130M270 168L284 176 290 174\" fill=\"none\" stroke=\"#ff5a4d\" stroke-width=\"5\" pathLength=\"1\" stroke-dasharray=\"1 1\"/><path id=\"ck2\" d=\"M200 130L188 146 190 158 178 172\" fill=\"none\" stroke=\"#ff5a4d\" stroke-width=\"5\" pathLength=\"1\" stroke-dasharray=\"1 1\"/></g><g id=\"fix\"><path d=\"M470 60H580V100Q580 130 610 130H670V250H470Z\" fill=\"#2b2f33\"/><circle cx=\"640\" cy=\"166\" r=\"44\" fill=\"#1f6b3a\"/><circle cx=\"640\" cy=\"166\" r=\"17\" fill=\"#fdfaf3\"/><path d=\"M580 100Q580 130 610 130\" fill=\"none\" stroke=\"#ffd873\" stroke-width=\"6\"/></g><g font-size=\"19\" font-weight=\"600\" fill=\"#17221c\"><text x=\"190\" y=\"36\" text-anchor=\"middle\">Before</text><text x=\"580\" y=\"36\" text-anchor=\"middle\">After</text><text x=\"190\" y=\"290\" text-anchor=\"middle\" fill=\"#b9231a\">Thin wall, sharp corner</text><text x=\"580\" y=\"290\" text-anchor=\"middle\" fill=\"#1f6b3a\">Thick ring, rounded corner</text></g></svg></div></div>\n<div class=\"layer\" id=\"rai\"><div class=\"sheet\"><svg viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"First the open lid sags, then rails jam, then longer links hold it\"><g class=\"r0\" transform=\"translate(0 0)\"><rect x=\"40\" y=\"210\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#55584f\"/><g class=\"lid\"><rect x=\"40\" y=\"110\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#2b2f33\"/><rect x=\"62\" y=\"98\" width=\"80\" height=\"10\" rx=\"3\" fill=\"#2653c9\"/></g><path class=\"lk\" d=\"M190 118L216 166L190 226\" fill=\"none\" stroke=\"#8b8e91\" stroke-width=\"10\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"290\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"600\" fill=\"#b9231a\">The lid sags</text></g><g class=\"r1\" transform=\"translate(250 0)\"><rect x=\"40\" y=\"210\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#55584f\"/><g class=\"lid\"><rect x=\"40\" y=\"110\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#2b2f33\"/><rect x=\"62\" y=\"98\" width=\"80\" height=\"10\" rx=\"3\" fill=\"#2653c9\"/></g><path class=\"lk\" d=\"M190 118L216 166L190 226\" fill=\"none\" stroke=\"#8b8e91\" stroke-width=\"10\" stroke-linejoin=\"round\"/><path d=\"M52 84V214\" stroke=\"#b9231a\" stroke-width=\"9\"/><path class=\"jam\" d=\"M34 118l14 10-14 10M70 118l-14 10 14 10\" fill=\"none\" stroke=\"#ff5a4d\" stroke-width=\"4\"/><text x=\"120\" y=\"290\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"600\" fill=\"#b9231a\">Rails jam and break</text></g><g class=\"r2\" transform=\"translate(500 0)\"><rect x=\"40\" y=\"210\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#55584f\"/><g class=\"lid\"><rect x=\"40\" y=\"110\" width=\"150\" height=\"34\" rx=\"4\" fill=\"#2b2f33\"/><rect x=\"62\" y=\"98\" width=\"80\" height=\"10\" rx=\"3\" fill=\"#2653c9\"/></g><path class=\"lk\" d=\"M190 112L236 166L190 226\" fill=\"none\" stroke=\"#1f6b3a\" stroke-width=\"10\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"290\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"600\" fill=\"#1f6b3a\">Longer links</text></g></svg></div></div>\n<div class=\"layer\" id=\"bat\"><div class=\"sheet\"><p class=\"hd\">Brightness of the light, compared with the start</p><svg viewBox=\"0 0 740 350\" role=\"img\" aria-label=\"Brightness falls to 76 percent after 20 seconds, 65 after 1 minute, collapses from 60 to 37 percent just after 5 minutes, and is 2.8 percent after 21 minutes\"><g font-size=\"16\" fill=\"#55584f\"><path d=\"M70 290.0H721\" stroke=\"#dccfb9\"/><text x=\"60\" y=\"296.0\" text-anchor=\"end\">0%</text><path d=\"M70 227.5H721\" stroke=\"#dccfb9\"/><text x=\"60\" y=\"233.5\" text-anchor=\"end\">25%</text><path d=\"M70 165.0H721\" stroke=\"#dccfb9\"/><text x=\"60\" y=\"171.0\" text-anchor=\"end\">50%</text><path d=\"M70 102.5H721\" stroke=\"#dccfb9\"/><text x=\"60\" y=\"108.5\" text-anchor=\"end\">75%</text><path d=\"M70 40.0H721\" stroke=\"#dccfb9\"/><text x=\"60\" y=\"46.0\" text-anchor=\"end\">100%</text><text x=\"70\" y=\"316\" text-anchor=\"middle\">0</text><text x=\"225\" y=\"316\" text-anchor=\"middle\">5</text><text x=\"380\" y=\"316\" text-anchor=\"middle\">10</text><text x=\"535\" y=\"316\" text-anchor=\"middle\">15</text><text x=\"690\" y=\"316\" text-anchor=\"middle\">20</text><text x=\"395\" y=\"340\" text-anchor=\"middle\">Minutes on one 9 V battery</text></g><g id=\"curve\"><polyline points=\"70.0,40.0 80.3,100.0 101.0,127.5 225.0,132.5 231.2,140.0 241.4,197.5 290.1,257.5 721.0,283.0\" fill=\"none\" stroke=\"#b9231a\" stroke-width=\"3\"/><g fill=\"#b9231a\" stroke=\"#fdfaf3\" stroke-width=\"2\"><circle cx=\"70.0\" cy=\"40.0\" r=\"5\"/><circle cx=\"80.3\" cy=\"100.0\" r=\"5\"/><circle cx=\"101.0\" cy=\"127.5\" r=\"5\"/><circle cx=\"225.0\" cy=\"132.5\" r=\"5\"/><circle cx=\"231.2\" cy=\"140.0\" r=\"5\"/><circle cx=\"241.4\" cy=\"197.5\" r=\"5\"/><circle cx=\"290.1\" cy=\"257.5\" r=\"5\"/><circle cx=\"721.0\" cy=\"283.0\" r=\"5\"/></g></g><g font-size=\"17\" font-weight=\"600\" fill=\"#17221c\"><text x=\"112\" y=\"104\">76% after 20 s</text><text x=\"252\" y=\"196\">Collapse after 5 min</text><text x=\"714\" y=\"268\" text-anchor=\"end\">2.8% after 21 min</text></g></svg><p>Dots are values from the test log. The lines between them are only a guide.</p></div></div>\n<div class=\"layer\" id=\"chk\"><div class=\"sheet\"><svg viewBox=\"0 0 760 320\" role=\"img\" aria-label=\"The model without its spring passes the check. With the spring drawn in, the spring touches the guard.\"><g font-size=\"19\" font-weight=\"600\" fill=\"#17221c\"><text x=\"190\" y=\"32\" text-anchor=\"middle\">What the check saw</text><text x=\"570\" y=\"32\" text-anchor=\"middle\">What was missing</text></g><g transform=\"translate(0 0)\"><rect x=\"70\" y=\"60\" width=\"44\" height=\"190\" rx=\"5\" fill=\"#2b2f33\"/><g class=\"guard\"><rect x=\"232\" y=\"60\" width=\"24\" height=\"190\" rx=\"5\" fill=\"#8b8e91\"/></g></g><g transform=\"translate(380 0)\"><rect x=\"70\" y=\"60\" width=\"44\" height=\"190\" rx=\"5\" fill=\"#2b2f33\"/><g class=\"guard\"><rect x=\"232\" y=\"60\" width=\"24\" height=\"190\" rx=\"5\" fill=\"#8b8e91\"/></g><g class=\"spr\"><path d=\"M150 66l46 14-46 14 46 14-46 14 46 14-46 14 46 14-46 14 46 14-46 14 46 14\" fill=\"none\" stroke=\"#b9231a\" stroke-width=\"7\" stroke-linejoin=\"round\"/></g></g><g font-size=\"19\" font-weight=\"600\"><text x=\"190\" y=\"296\" text-anchor=\"middle\" fill=\"#1f6b3a\">Clear</text><text x=\"570\" y=\"296\" text-anchor=\"middle\" fill=\"#b9231a\" id=\"hit\">Spring hits the guard</text></g></svg></div></div>",
 "steps": [
  {
   "scene": -1,
   "id": "short",
   "phase": "In short",
   "chap": "Summary",
   "title": "A light box for leaves too wide for rollers",
   "a": [
    "What it is",
    "A phone light box for wide leaves, opened with one squeeze. It is a design in CAD, not tested yet."
   ],
   "b": [
    "What I did",
    "Designed all of it, through 14 revisions so far."
   ],
   "kind": "Frames from the steps. <b>Pick one</b> to see it move"
  },
  {
   "scene": 0,
   "id": "why",
   "phase": "Define",
   "chap": "Need",
   "title": "Wide leaves don’t fit a roller",
   "a": [
    "The need",
    "LeafDoc pulls long leaves through rollers. A grape leaf is wide, so it has to lie flat."
   ],
   "b": [
    "What it takes",
    "A box that opens around the leaf, closes on it and lights it from below."
   ],
   "kind": "<b>Simplified 3D model</b> of a design in CAD"
  },
  {
   "scene": 1,
   "id": "squeeze",
   "phase": "Design",
   "chap": "Mechanism",
   "title": "One squeeze opens both halves",
   "a": [
    "What I did",
    "Joined both halves with equal links, so one squeeze moves them apart."
   ],
   "b": [
    "What it does",
    "The lid lifts straight off the leaf, without sliding across it."
   ],
   "kind": "<b>Simplified 3D model</b> of a design in CAD and its movement"
  },
  {
   "scene": 2,
   "id": "latch",
   "phase": "Test and fix",
   "chap": "Latch",
   "title": "The latch came out",
   "a": [
    "What broke",
    "The spring pulled the latch at an angle, and it came out of the handle."
   ],
   "b": [
    "What I changed",
    "Put it in line with the spring and held it in with a screwed cap."
   ],
   "kind": "<b>Illustration</b> of a recorded fault"
  },
  {
   "scene": 3,
   "id": "crack",
   "phase": "Test and fix",
   "chap": "Brackets",
   "title": "The brackets cracked",
   "a": [
    "What broke",
    "The pivot screws cracked the printed brackets. There was too little plastic around each hole."
   ],
   "b": [
    "What I changed",
    "A thicker ring around every hole, and rounded inside corners."
   ],
   "kind": "<b>Illustration</b> of a recorded fault"
  },
  {
   "scene": 4,
   "id": "rails",
   "phase": "Test and fix",
   "chap": "Rails",
   "title": "The guide rails jammed",
   "a": [
    "What broke",
    "The open lid sagged under a phone. The rails I added to hold it level jammed and broke."
   ],
   "b": [
    "What I changed",
    "Took the rails out and made the links longer."
   ],
   "kind": "<b>Illustration</b> of a recorded fault"
  },
  {
   "scene": 5,
   "id": "battery",
   "phase": "Test and fix",
   "chap": "Battery",
   "title": "The light faded on 9 V",
   "a": [
    "What I measured",
    "The light lost 24% in 20 seconds and collapsed after 5 minutes."
   ],
   "b": [
    "What I changed",
    "The design now has a rechargeable lithium pack."
   ],
   "kind": "<b>Measured</b> on 10 December 2026: one run, one fresh battery"
  },
  {
   "scene": 6,
   "id": "ai",
   "phase": "Test and fix",
   "chap": "Checks",
   "title": "A check missed the springs",
   "a": [
    "What went wrong",
    "I use AI to help model and check. One check passed without the springs, and one of them hit a cable guard."
   ],
   "b": [
    "What I changed",
    "No moving cable there, and springs are now part of every check."
   ],
   "kind": "<b>Illustration</b> of a recorded design review"
  },
  {
   "scene": 7,
   "id": "system",
   "phase": "Next",
   "chap": "Print it",
   "title": "The current design",
   "a": [
    "Where it stands",
    "Early versions were printed. This one is a design in CAD, not tested yet."
   ],
   "b": [
    "What’s next",
    "Print it, then test the latch, the light seal, the power supply and the grip."
   ],
   "kind": "<b>Simplified 3D model</b> of a design in CAD, not yet tested"
  }
 ]
};
