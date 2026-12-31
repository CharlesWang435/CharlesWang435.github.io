// written by tools/stories/build.py from tools/stories/process.py
export default {
 "name": "LeafSpec-X",
 "sub": "Leaf microscope, my M.S. thesis",
 "head": "From 15 minutes a leaf to 3",
 "nums": [
  [
   "3 min",
   "per leaf, down from 15"
  ],
  [
   "100x",
   "edge to midrib"
  ]
 ],
 "layers": "<div class=\"layer\" id=\"short\"><ol><li><button data-n=\"2\"><img src=\"stories/t-microscope-fault.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Problem</b><span>Every focus move shook the stage</span></button></li><li><button data-n=\"3\"><img src=\"stories/t-microscope-cost.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Cause</b><span>Focusing took most of the 15 minutes</span></button></li><li><button data-n=\"5\"><img src=\"stories/t-microscope-decision.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Decision</b><span>Focus with a liquid lens instead</span></button></li><li><button data-n=\"9\"><img src=\"stories/t-microscope-result.webp\" width=\"640\" height=\"400\" alt=\"\"><b>Result</b><span>3 minutes a leaf</span></button></li></ol></div>\n<div class=\"layer\" id=\"strip\"><div class=\"round\" role=\"img\" aria-label=\"One of 43 microscope pictures of a corn leaf’s cross section\"></div><p class=\"n pinline\"></p><div class=\"film\"><img src=\"bench/strip-0.webp\" width=\"2400\" height=\"70\" alt=\"43 pictures joined into one cross section of a corn leaf\"><i class=\"mark\"></i></div><div class=\"ends film-ends\"><span>Leaf edge</span><span>Midrib</span></div></div>\n<div class=\"layer corner\" id=\"eye\"><div class=\"round\"><i></i></div><b></b></div>\n<div class=\"layer\" id=\"time\"><div class=\"sheet\"><p class=\"hd\">One leaf, 15 minutes</p><div class=\"cells\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><em>the rest</em></div><p class=\"clock\"><b id=\"clock\">0 min</b> spent focusing</p><p>Each square is one picture and about 20 seconds of focusing.</p></div></div>\n<div class=\"layer\" id=\"side\"><figure class=\"print\"><div class=\"on\"><img src=\"images/microscope-p1-front.webp\" width=\"1600\" height=\"1067\" alt=\"Front of prototype 1: the objective between two threaded rods, above a leaf clamp on a rail. A square motor sticks out at the right end of the rail.\"><span class=\"pin\" style=\"left:20%;top:32%\">Threaded rods for focus</span><span class=\"pin\" style=\"left:31%;top:80%\">Leaf clamp on its rail</span><span class=\"pin hot\" style=\"left:83%;top:57%\">Motor, all on one side</span></div><figcaption>Prototype 1. The focus stage above, the added leaf drive below.</figcaption></figure></div>\n<div class=\"layer\" id=\"optics\"><div class=\"sheet\"><svg viewBox=\"0 0 700 300\" role=\"img\" aria-label=\"Light from the leaf passes through the liquid lens. As its surface curves more, the light meets exactly on the camera.\"><path id=\"rays\" d=\"\" fill=\"none\" stroke=\"#1f8a4a\" stroke-width=\"2\" opacity=\".75\"/><path id=\"lens\" d=\"\" fill=\"#9cc7ee\" stroke=\"#2653c9\" stroke-width=\"3\" opacity=\".92\"/><rect x=\"292\" y=\"58\" width=\"36\" height=\"14\" fill=\"#2b2f33\"/><rect x=\"292\" y=\"228\" width=\"36\" height=\"14\" fill=\"#2b2f33\"/><rect x=\"60\" y=\"112\" width=\"10\" height=\"76\" rx=\"3\" fill=\"#5f9a35\"/><rect x=\"630\" y=\"84\" width=\"16\" height=\"132\" rx=\"3\" fill=\"#2b2f33\"/><ellipse id=\"spot\" cx=\"630\" cy=\"150\" rx=\"5\" ry=\"30\" fill=\"#ffb000\"/><g font-size=\"19\" font-weight=\"600\" fill=\"#17221c\"><text x=\"40\" y=\"216\">Leaf</text><text x=\"310\" y=\"270\" text-anchor=\"middle\">Liquid lens</text><text x=\"638\" y=\"246\" text-anchor=\"middle\">Camera</text><text x=\"235\" y=\"36\" text-anchor=\"end\">Electric signal</text></g><rect x=\"250\" y=\"20\" width=\"150\" height=\"20\" rx=\"4\" fill=\"#e6ddc9\"/><rect id=\"sig\" x=\"250\" y=\"20\" width=\"10\" height=\"20\" rx=\"4\" fill=\"#2653c9\"/></svg></div><div class=\"round\" id=\"focus\"><i></i></div><b id=\"state\" class=\"pinline\"></b></div>\n<div class=\"layer\" id=\"race\"><div class=\"sheet\"><p class=\"hd\">Same leaf, same clock</p><p class=\"lane\"><b>Prototype 1, moving stage</b><span id=\"mA\"></span></p><div class=\"run\"><div id=\"rA\"><img src=\"bench/strip-0.webp\" width=\"2400\" height=\"70\" alt=\"\"></div></div><p class=\"lane\"><b>Liquid lens</b><span id=\"mB\"></span></p><div class=\"run\"><div id=\"rB\"><img src=\"bench/strip-0.webp\" width=\"2400\" height=\"70\" alt=\"\"></div></div><p>Both rows run on the same clock. The strip is a real leaf from prototype 1.</p></div></div>",
 "steps": [
  {
   "scene": -1,
   "id": "short",
   "phase": "In short",
   "chap": "Summary",
   "title": "From 15 minutes a leaf to 3",
   "a": [
    "What it is",
    "A handheld microscope that photographs a leaf’s cross section at 100x."
   ],
   "b": [
    "What I did",
    "Designed it, and replaced the shaking focus stage with a liquid lens."
   ],
   "kind": "Frames from the steps. <b>Pick one</b> to see it move"
  },
  {
   "scene": 0,
   "id": "need",
   "phase": "Define",
   "chap": "Need",
   "title": "See inside a corn leaf",
   "a": [
    "The need",
    "Nitrogen may leave clues inside a leaf. Finding them takes its cross section at 100x, from edge to midrib."
   ],
   "b": [
    "What it takes",
    "43 pictures for this leaf, each one focused, then joined."
   ],
   "kind": "<b>Real pictures</b> from prototype 1, colors enhanced"
  },
  {
   "scene": 1,
   "id": "fault",
   "phase": "Define",
   "chap": "Problem",
   "title": "Every focus move shook the stage",
   "a": [
    "What I did",
    "Built prototype 1 with the same kind of focus drive as the lab’s microscope: a motor and gears that lift the leaf."
   ],
   "b": [
    "What it did",
    "It shook after every move. One picture took about 20 seconds."
   ],
   "kind": "<b>Illustration</b>: shaking enlarged, blur simulated on real pictures"
  },
  {
   "scene": 2,
   "id": "cost",
   "phase": "Diagnose",
   "chap": "Cause",
   "title": "Where the 15 minutes went",
   "a": [
    "What I found",
    "About 40 pictures at about 20 seconds each. Focusing took most of the time."
   ],
   "b": [
    "What it meant",
    "Moving the leaf faster would have changed little. The focus had to be redesigned."
   ],
   "kind": "<b>Calculated</b> from about 40 pictures at about 20 s each"
  },
  {
   "scene": 3,
   "id": "tilt",
   "phase": "Diagnose",
   "chap": "Tilt",
   "title": "An off-center motor tilted the stage",
   "a": [
    "What I did",
    "Added a drive to slide the leaf, with its motor at one end."
   ],
   "b": [
    "What it did",
    "Its weight tilted the stage and let in stray light."
   ],
   "kind": "<b>Real photo</b> of prototype 1, labels added"
  },
  {
   "scene": 4,
   "id": "decision",
   "phase": "Design",
   "chap": "Decision",
   "title": "Move the focus, not the leaf",
   "a": [
    "What I did",
    "Replaced the moving focus stage with a liquid lens."
   ],
   "b": [
    "What it did",
    "An electric signal now focuses the picture, and the stage stays still."
   ],
   "kind": "<b>Illustration</b> of the principle. Real picture from prototype 1, simulated blur"
  },
  {
   "scene": 5,
   "id": "path",
   "phase": "Design",
   "chap": "Optics",
   "title": "Where the lens had to go",
   "a": [
    "What I did",
    "Put the liquid lens in the path back to the camera."
   ],
   "b": [
    "What it does",
    "It focuses the picture. The light on its way to the leaf doesn’t pass through it."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design, light path drawn"
  },
  {
   "scene": 6,
   "id": "stage",
   "phase": "Design",
   "chap": "Mechanics",
   "title": "The old motor got a new job",
   "a": [
    "What I did",
    "Used the old focus motor to slide the leaf, with a small gear and a rack."
   ],
   "b": [
    "What it did",
    "Focus and position no longer depend on each other, and the off-center drive is gone."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design, travel chosen for the view"
  },
  {
   "scene": 7,
   "id": "system",
   "phase": "Build",
   "chap": "System",
   "title": "Everything in one handheld body",
   "a": [
    "What I did",
    "Built optics, mechanics and electronics into one body, and wrote its web console and stitching program."
   ],
   "b": [
    "What it does",
    "It shows the leaf live, steps it past the lens and joins the pictures."
   ],
   "kind": "<b>Simplified 3D model</b> of the real design"
  },
  {
   "scene": 8,
   "id": "result",
   "phase": "Test",
   "chap": "Result",
   "title": "15 minutes became 3",
   "a": [
    "What I did",
    "Timed it on real leaves, fewer than 10 so far."
   ],
   "b": [
    "What it did",
    "Cut a leaf from 15 minutes to 3. Whether the pictures show nitrogen is still open."
   ],
   "kind": "<b>Measured.</b> The 3 minutes was timed on fewer than 10 leaves. The strips show the pace only"
  }
 ]
};
