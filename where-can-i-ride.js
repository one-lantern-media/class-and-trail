/* Class & Trail · "Where can a Class X e-bike ride?" (one-lantern-media/class-and-trail)
   Mounts into any element with class "ct-slot-where-can-i-ride". Optional fixed state: add class "ct-state-tx" (etc.).
   No outside requests; nothing a visitor picks is sent anywhere. Rows come from the Reviewer-GO state pages (1 Dec 2026).
   New Jersey is shown by its own categories, never by class (Reviewer and Content Chef rule). */
(function () {
  var CHECKED = "Last checked 30 Nov 2026";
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
    NY: { name: "New York", part: true }, CO: { name: "Colorado", none: true }, FL: { name: "Florida", none: true },
    WA: { name: "Washington", none: true }, MA: { name: "Massachusetts", none: true }
  };
  var ORDER = ["TX", "CA", "IL", "UT", "NJ", "NY", "CO", "FL", "WA", "MA"];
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
          (s.part ? "Some rules are traced; the state page lists what is and isn't yet." : "We haven't traced " + esc(s.name) + "'s rules yet, so we won't guess. Check the state transportation department.") + "</p>";
      } else {
        h += '<span class="ctw-pill">' + state + " · " + esc(s.pill) + '</span><span class="ctw-mono">' + CHECKED + "</span>" + (s.note ? '<span class="ctw-mono"><b>' + esc(s.note) + "</b></span>" : "") +
          "<p>Summary of state law with links. Not legal advice; local rules can differ.</p>" + (fixed ? "" : '<a href="/page/states/' + s.slug + '">Read the ' + esc(s.name) + " page</a>");
      }
      h += "</div></div><div>";
      var rows = (s.none || s.part) ? [] : s.stops(cls);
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
  document.querySelectorAll(".ct-slot-where-can-i-ride").forEach(function (h) { if (!h.getAttribute("data-ctw")) { h.setAttribute("data-ctw", "1"); mount(h); } });
})();
