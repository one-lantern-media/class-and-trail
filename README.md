# class-and-trail

Interactive tools for classandtrail.com, a One Lantern Media site. Plain built JavaScript and CSS: no build step on GitHub, no outside requests, and nothing a visitor types or picks is sent anywhere.

| File | What it does |
|---|---|
| `where-can-i-ride.js` | "Where can a Class X e-bike ride?" Pick a class and a state; see each place on a path with its law section. Rows come from the site's Reviewer-approved state pages. New Jersey is shown by its own categories, not by class. |
| `fit-finder.js` | Which e-bike fits me? Height, rider plus cargo, the class allowed where you ride, and throttle, over the bike shelf. Only maker-stated facts. |
| `tools.css` | Styles shared by both tools. |

The site loads these through a small footer script, pinned to a commit with jsDelivr (`https://cdn.jsdelivr.net/gh/one-lantern-media/class-and-trail@<commit>/...`). A repo change never reaches the live site until the footer is re-pinned.
