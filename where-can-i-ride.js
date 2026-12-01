/* Class & Trail · "Where can a Class X e-bike ride?" (one-lantern-media/class-and-trail)
   Mounts into any element with class "ct-slot-where-can-i-ride". Optional fixed state: add class "ct-state-tx" (etc.).
   No outside requests; nothing a visitor picks is sent anywhere. Rows come from the Reviewer-GO state pages (1 Dec 2026). v2: FL, WA, NY, OR, AZ, MI, OH rows; CO and PA Partial rows; MA Partial with link.
   New Jersey is shown by its own categories, never by class (Reviewer and Content Chef rule). */
(function () {
  var CHECKED = "Last checked 30 Nov to 1 Dec 2026";
  var ST = {
    TX: { name: "Texas", slug: "texas", pill: "Covered", stops: function (c) { return [
      ["yes", "Roads", "The state and cities may not ban e-bikes on highways used mainly by motor vehicles.", "Transp. Code §551.106(a)"],
      ["yes", "Bike lanes", "Allowed where regular bicycles are allowed.", "§551.106(a)"],
      ["lim", "Paved paths", "The state or a city may set bicycle speed limits on paths.", "§551.106(b)(2)"],
      ["lim", "Natural-surface paths", "May be limited on unpaved paths closed to motor vehicles.", "§551.106(a)(2)"],
      ["lim", "Sidewalks", "The state or a city may ban bicycles on sidewalks. Check locally.", "§551.106(b)(1)"],
      c === 3 ? ["lim", "Age 15+", "Class 3: 15 and older may operate; a younger person may ride as a passenger.", "§551.107(c)"]
              : ["yes", "Any age", "No class minimum age in state law.", "§551.107"]]; } },
    CA: { name: "California", slug: "california", pill: "Covered", stops: function (c) { return [
      ["yes", "Bike paths", "No state ban on any e-bike class since 1 Jan 2023.", "VEH 21207.5 (AB 1909)"],
      ["lim", "Recreational trails", "A local agency may ban e-bikes, or a class of e-bike, on trails it manages.", "VEH 21207.5(b)"],
      ["lim", "State Parks", "California State Parks may ban e-bikes, or a class, on its paths and trails.", "VEH 21207.5(c)"],
      ["nt", "Sidewalks", "Set by each city. Check locally.", "Local ordinance"],
      c === 3 ? ["lim", "Age 16+", "Class 3: 16 and older may operate.", "VEH 21213(a)"] : ["yes", "Any age", "No class minimum age.", "VEH 21213"],
      c === 3 ? ["lim", "Helmet: all riders", "Class 3: all riders and passengers, any age.", "VEH 21213(b)"]
              : ["lim", "Helmet under 18", "Same rule as any bicycle.", "VEH 21212(a)"]]; } },
    IL: { name: "Illinois", slug: "illinois", pill: "Covered", note: "Changes on 1 Jan 2027", stops: function (c) { return [
      ["lim", "Sidewalks", "E-bikes may not be ridden on sidewalks.", "625 ILCS 5/11-1517"],
      ["nt", "Paths and trails", "Not traced yet: check the path's manager. From 1 Jan 2027, park, forest preserve and other districts may set e-bike rules.", "Public Act 104-0854"],
      c === 3 ? ["lim", "Age 16+", "Class 3: 16 and older may operate.", "625 ILCS 5/11-1517"]
              : ["lim", "Age 15+ from 2027", "No state minimum until 31 Dec 2026; 15 and older from 1 Jan 2027.", "Public Act 104-0854"],
      ["nt", "Helmet", "Not traced yet: check the Illinois Secretary of State.", ""]]; } },
    UT: { name: "Utah", slug: "utah", pill: "Covered", note: "Age rules change on 5 May 2027", stops: function (c) { return [
      ["yes", "Bike paths and trails", "E-bikes are allowed on paths and trails designated for bicycles.", "41-6a-1115.5(2)"],
      ["lim", "Local limits", "Local authorities and state agencies may restrict e-bikes, or a class, on sidewalks, paths and trails.", "41-6a-1115.5(3)"],
      ["lim", "Helmet under 21", "Riders under 21 on a highway, on any e-bike class.", "41-6a-1505(1)"],
      c === 3 ? ["lim", "Age 16+ (until 5 May 2027)", "Under 16 may not operate a Class 3.", "41-6a-1115.5"]
              : ["lim", "Under 14", "Needs a parent's direct supervision with the motor on.", "41-6a-1115.5"]]; } },
    NJ: { name: "New Jersey", slug: "new-jersey", pill: "Covered: own categories", note: "Insurance rule starts 1 Jan 2027", noClass: true, stops: function () { return [
      ["lim", "Its own categories", "New Jersey doesn't use Class 1, 2 and 3. It sorts e-bikes into its own categories.", "R.S.39:1-1 (P.L.2025, c.285)"],
      ["lim", "Under 15", "May not ride a low-speed electric bicycle or a motorized bicycle.", "N.J.S.A. 39:4-14.3"],
      ["lim", "15 and 16", "Need a motorized bicycle license or permit.", "N.J.S.A. 39:4-14.3"],
      ["lim", "Registration", "Registration required; check the NJ Motor Vehicle Commission (MVC) for when it applies to you.", "P.L.2025, c.285"],
      ["nt", "Roads, bike lanes and paths", "Not traced yet: check the town, county or park.", ""],
      ["nt", "Helmet", "Not traced yet: check the NJ Motor Vehicle Commission.", ""]]; } },
    FL: { name: "Florida", slug: "florida", pill: "Covered", stops: function (c) { return [
      ["yes", "Roads, lanes and paths", "Wherever bicycles are allowed, including streets, shoulders, bike lanes, and bicycle or multiuse paths.", "Fla. Stat. 316.20655(7)"],
      ["lim", "Local limits", "Local governments may regulate e-bikes on streets and sidewalks; path, trail, beach and dune managers may restrict or prohibit them.", "316.20655(1)"],
      ["lim", "Helmet under 16", "Riders and passengers under 16 (the bicycle helmet rule).", "316.2065(3)(d); 316.20655(1)"],
      ["yes", "Any age", "No state minimum age; a local government may set minimum ages by ordinance.", "316.20655(8)"],
      ["yes", "No license", "No license, registration or title.", "316.20655(2)"]]; } },
    WA: { name: "Washington", slug: "washington", pill: "Covered", stops: function (c) { return [
      ["yes", "Roads", "E-bikes may use highways to the same extent as bicycles.", "RCW 46.61.710(6)"],
      c === 3 ? ["lim", "Shared-use paths", "Class 3: not on shared-use paths unless a local jurisdiction allows it.", "RCW 46.61.710"]
              : ["yes", "Shared-use paths", "Allowed; local jurisdictions and state agencies may restrict or regulate them.", "RCW 46.61.710"],
      c === 3 ? ["lim", "Sidewalks", "Class 3: not allowed, unless there's no alternative or a local ordinance allows it.", "RCW 46.61.710(3)"]
              : ["nt", "Sidewalks", "Not traced yet: check your city.", ""],
      ["lim", "Natural-surface trails", "No e-bikes on nonmotorized natural-surface trails unless the managing agency allows them.", "RCW 46.61.710(9)"],
      c === 3 ? ["lim", "Age 16+", "Class 3: 16 and older may operate.", "RCW 46.20.500(3)"] : ["yes", "Any age", "No state minimum age.", "RCW 46.20.500(3)"],
      ["nt", "Helmet", "Not traced yet: check your city or county.", ""]]; } },
    NY: { name: "New York", slug: "new-york", pill: "Covered", stops: function (c) { return [
      c === 3 ? ["lim", "Class 3 is different here", "A 25 mph throttle class, only in a city of 1 million or more; prohibited anywhere else.", "VTL §102-c(c); §1242(10)"]
              : ["lim", "Roads", "Only on highways with a posted limit of 30 mph or less, unless local law says otherwise.", "VTL §1242(8)"],
      ["lim", "Sidewalks", "Not allowed, unless a local law allows it.", "VTL §1242(5)"],
      ["lim", "Public lands and greenways", "Not allowed unless designated and posted for e-bikes.", "VTL §1242(4)"],
      ["lim", "Age 16+", "16 and older may operate.", "VTL §1242(2)"],
      c === 3 ? ["lim", "Helmet: all operators", "All Class 3 operators.", "VTL §1238"] : ["lim", "Helmet ages 1 to 13", "Operators and passengers aged 1 to 13.", "VTL §1238"]]; } },
    MA: { name: "Massachusetts", slug: "massachusetts", part: true },
    OR: { name: "Oregon", slug: "oregon", pill: "Covered", note: "A 2026 age change: start date to confirm", stops: function (c) { return [
      ["yes", "Treated as a bicycle", "A bicycle, not a motor vehicle, unless a statute says otherwise.", "ORS 814.405"],
      ["lim", "Sidewalks", "Riding an e-bike on a sidewalk is an offense.", "ORS 814.405"],
      ["nt", "Bike lanes and paths", "Not traced yet: check ODOT and the path's manager.", ""],
      c === 1 ? ["lim", "Age 16+ (current statute)", "A 2026 law changes Class 1 to 14 and older; start date to confirm. Check Oregon DMV.", "ORS 807.020(15); Oregon Laws 2026 ch. 101"]
              : ["lim", "Age 16+", "16 and older may operate.", "ORS 807.020(15)"],
      ["lim", "Helmet under 16", "Riders under 16, and riders carrying a passenger under 16.", "ORS 814.486; ORS 814.405"]]; } },
    AZ: { name: "Arizona", slug: "arizona", pill: "Covered", stops: function (c) { return [
      ["yes", "Treated as a bicycle", "Riders have the rights, privileges and duties of a person riding a bicycle.", "ARS 28-819(A)"],
      ["yes", "No license", "No title, registration, license or insurance.", "ARS 28-819(B)"],
      c === 3 ? ["lim", "Bicycle and multiuse paths", "Class 3: not allowed unless the path is within or next to a road, or the agency allows it.", "ARS 28-819(D), (E)"]
              : ["yes", "Bicycle and multiuse paths", "Allowed; a local authority or state agency may prohibit them on its paths.", "ARS 28-819(D)"],
      ["nt", "Age", "Not traced yet: check Arizona DPS or your city.", ""],
      ["nt", "Helmet", "Not traced yet: check Arizona DPS or your city.", ""]]; } },
    MI: { name: "Michigan", slug: "michigan", pill: "Covered", stops: function (c) { return [
      ["yes", "Roads and bike lanes", "Any part of a highway open to bicycles, including bike lanes and the shoulder.", "MCL 257.662a(6)"],
      c === 1 ? ["yes", "Paved and rail trails", "Allowed on paved, limestone and rail trails; the managing authority may regulate or prohibit.", "MCL 257.662a(8), (9)"]
              : ["lim", "Paved and rail trails", "Only if the managing authority allows.", "MCL 257.662a(8), (9)"],
      ["lim", "Natural-surface trails", "Not on nonmotorized natural-surface trails unless the managing authority allows.", "MCL 257.662a(10)"],
      c === 3 ? ["lim", "Age 14+", "Class 3: 14 and older may operate.", "MCL 257.662a(4)(a)"] : ["yes", "Any age", "No state minimum age.", "MCL 257.662a(4)(a)"],
      c === 3 ? ["lim", "Helmet under 18", "Class 3: operators and passengers under 18.", "MCL 257.662a(4)(b)"] : ["nt", "Helmet", "Not traced yet: check your city.", ""]]; } },
    OH: { name: "Ohio", slug: "ohio", pill: "Covered", stops: function (c) { return [
      c === 3 ? ["lim", "Bike and shared-use paths", "Class 3: not allowed unless the path is within or next to a highway, or the authority allows it.", "ORC 4511.522(C)(2)"]
              : ["yes", "Bike and shared-use paths", "Allowed unless the local authority or state agency prohibits them.", "ORC 4511.522(C)(1)"],
      ["lim", "Natural-surface trails", "Not on trails historically reserved for nonmotorized use, unless the authority allows.", "ORC 4511.522(C)(3)"],
      c === 3 ? ["lim", "Age 16+", "Class 3: 16 and older may operate.", "ORC 4511.522(D)(1)"] : ["yes", "Any age", "No state minimum age.", "ORC 4511.522(D)(1)"],
      c === 3 ? ["lim", "Helmet: all riders", "Class 3: all operators and passengers, any age.", "ORC 4511.522(D)(2)"] : ["nt", "Helmet", "Not traced yet: check your city.", ""]]; } },
    GA: { name: "Georgia", slug: "georgia", pill: "Covered", checked: "Last checked 1 Dec 2026", stops: function (c) { return [
      ["yes", "Bike lanes", "Georgia defines bike lanes as for bicycles and e-bikes.", "O.C.G.A. 40-1-1(6.1)"],
      c === 3 ? ["lim", "Bike and shared-use paths", "Class 3: only on paths within or next to a highway, or where the path's manager allows it.", "O.C.G.A. 40-6-303(a)(2)"]
              : ["yes", "Bike and shared-use paths", "Allowed where bicycles are allowed, unless the path's manager prohibits it.", "O.C.G.A. 40-6-303(a)(1)"],
      ["lim", "Natural-surface trails", "Trails made for nonmotorized use are set by the land manager.", "O.C.G.A. 40-6-303(a)(3)"],
      ["nt", "Sidewalks", "Not traced yet: check your city.", ""],
      c === 3 ? ["lim", "Age 15+", "Class 3: 15 and older may operate; a younger person may ride as a passenger on a Class 3 built for passengers.", "O.C.G.A. 40-6-303(b)"]
              : ["yes", "Any age", "No state minimum age.", "O.C.G.A. 40-6-303(b)"],
      c === 3 ? ["lim", "Helmet: all riders", "Class 3: every rider and passenger, any age.", "O.C.G.A. 40-6-303(c)"]
              : ["lim", "Helmet under 16", "Riders and passengers under 16 (the bicycle helmet rule).", "O.C.G.A. 40-6-296(d); 40-6-301"]]; } },
    PA: { name: "Pennsylvania", slug: "pennsylvania", pill: "Partial: own definition", partPill: true, noClass: true, stops: function () { return [
      ["lim", "Its own definition", "Pennsylvania doesn't use Class 1, 2 and 3. A \"pedalcycle with electric assist\" has a motor of 750 W or less and goes no more than 20 mph on motor power alone.", "75 Pa.C.S. §102"],
      ["lim", "Under 16", "May not operate a pedalcycle with electric assist.", "75 Pa.C.S. §3514"],
      ["nt", "Helmet", "Not traced yet: check PennDOT.", ""],
      ["nt", "Sidewalks", "Not traced yet: check PennDOT and your town.", ""],
      ["nt", "Paths and trails", "Not traced yet: check the path's manager.", ""]]; } },
    CO: { name: "Colorado", slug: "colorado", pill: "Partial", partPill: true, note: "From the 2017 act; later amendments (2018, 2022, 2025) don't change these rows; current statute text not yet confirmed", stops: function (c) { return [
      ["yes", "Not a motor vehicle", "E-bikes aren't motor vehicles and aren't registered.", "42-1-102(58)"],
      c === 3 ? ["lim", "Bike and pedestrian paths", "Class 3: not on a path unless it's within a street or highway, or the local authority permits it.", "42-4-1412(14)"]
              : ["yes", "Bike and pedestrian paths", "May ride where bicycles are allowed; a local authority may prohibit them on its paths.", "42-4-1412(14)"],
      c === 3 ? ["lim", "Age 16+", "Class 3: 16 and older on any street, highway or path.", "42-4-1412(15)(a)"] : ["yes", "Any age", "No state minimum age.", "42-4-1412(15)(a)"],
      c === 3 ? ["lim", "Helmet under 18", "Class 3: riders and passengers under 18.", "42-4-1412(15)(b)"] : ["nt", "Helmet", "Not traced yet: check your city.", ""]]; } }
  };
  var ORDER = ["AZ", "CA", "FL", "GA", "IL", "MI", "NJ", "NY", "OH", "OR", "TX", "UT", "WA", "CO", "MA", "PA"];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function label(k) { return k === "yes" ? "Allowed" : k === "lim" ? "Rule applies" : "Check locally"; }

  function mount(host) {
    var fixed = (host.className.match(/ct-state-([a-z]{2})/) || [])[1];
    fixed = fixed ? fixed.toUpperCase() : null;
    var state = fixed || "TX", cls = 3;
    host.innerHTML = "";
    var root = document.createElement("div"); root.className = "ctw";
    host.appendChild(root);
    function render() {
      var s = ST[state];
      var title = s.noClass ? 'Where can an <span class="ctw-nw">e-bike</span> ride in ' + esc(s.name) + "?"
        : "Where can a Class " + cls + ' <span class="ctw-nw">e-bike</span> ride' + (fixed ? " in " + esc(s.name) : "") + "?";
      var h = '<div class="ctw-strip"><div class="ctw-left"><span class="ctw-eyebrow">Where</span><h2 class="ctw-q">' + title + "</h2>";
      if (!s.noClass) {
        h += '<div class="ctw-seg" role="group" aria-label="Class">';
        [1, 2, 3].forEach(function (n) { h += '<button type="button" class="ctw-c' + n + '" aria-pressed="' + (n === cls) + '" value="' + n + '">Class ' + n + "</button>"; });
        h += "</div>";
      }
      if (!fixed) {
        h += '<label class="ctw-eyebrow" for="ctw-state">Your state</label><select id="ctw-state">';
        ORDER.forEach(function (k) { var x = ST[k]; h += '<option value="' + k + '"' + (k === state ? " selected" : "") + ">" + esc(x.name) + " · " + (x.none ? "Not covered yet" : x.part ? "Partial" : esc(x.pill)) + "</option>"; });
        h += "</select>";
      }
      h += '<div class="ctw-card" aria-live="polite">';
      if (s.none || s.part) {
        h += '<span class="ctw-pill ' + (s.part ? "ctw-part" : "ctw-none") + '">' + state + " · " + (s.part ? "Partial" : "Not covered yet") + "</span><p>" +
          (s.part ? "Some rules are traced; the state page lists what is and isn't yet." : "We haven't traced " + esc(s.name) + "'s rules yet, so we won't guess. Check the state transportation department.") + "</p>" +
          (s.part && s.slug && !fixed ? '<a href="/page/states/' + s.slug + '">Read the ' + esc(s.name) + " page</a>" : "");
      } else {
        h += '<span class="ctw-pill' + (s.partPill ? " ctw-part" : "") + '">' + state + " · " + esc(s.pill) + '</span><span class="ctw-mono">' + esc(s.checked || CHECKED) + "</span>" + (s.note ? '<span class="ctw-mono"><b>' + esc(s.note) + "</b></span>" : "") +
          "<p>Summary of state law with links. Not legal advice; local rules can differ.</p>" + (fixed ? "" : '<a href="/page/states/' + s.slug + '">Read the ' + esc(s.name) + " page</a>");
      }
      h += "</div></div><div>";
      var rows = (s.none || (s.part && !s.stops)) ? [] : s.stops(cls);
      h += '<div class="ctw-path" style="--n:' + Math.max(rows.length, 1) + '">';
      if (!rows.length) h += '<div class="ctw-stop ctw-nt"><span class="ctw-dot"></span><span class="ctw-k">No route yet</span><b>' + esc(s.name) + "</b><p>No guessed rules.</p></div>";
      rows.forEach(function (r) { h += '<div class="ctw-stop ctw-' + r[0] + '"><span class="ctw-dot"></span><span class="ctw-k">' + label(r[0]) + "</span><b>" + esc(r[1]) + "</b><p>" + esc(r[2]) + "</p>" + (r[3] ? '<span class="ctw-cite">' + esc(r[3]) + "</span>" : "") + "</div>"; });
      h += '</div><div class="ctw-legend"><span><i class="ctw-yes"></i>Allowed by state law</span><span><i class="ctw-lim"></i>Limits possible, or a rule applies</span><span><i class="ctw-ntl"></i>Not traced yet, or set locally</span></div></div></div>';
      root.innerHTML = h;
      root.querySelectorAll(".ctw-seg button").forEach(function (b) { b.addEventListener("click", function () { cls = +b.value; render(); var f = root.querySelector('.ctw-seg button[value="' + cls + '"]'); if (f) f.focus(); }); });
      var sel = root.querySelector("#ctw-state");
      if (sel) sel.addEventListener("change", function () { state = sel.value; render(); var f = root.querySelector("#ctw-state"); if (f) f.focus(); });
    }
    render();
  }
  document.querySelectorAll(".ct-slot-where-can-i-ride").forEach(function (h) { if (!h.getAttribute("data-ctw")) { h.setAttribute("data-ctw", "1"); h.setAttribute("data-clarity-mask", "true"); h.setAttribute("data-tool", "where-can-i-ride"); mount(h); } });
})();
