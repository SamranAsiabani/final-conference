// Speakers page renderer – Final
// - Uses localized fields when FA (name_fa, affil_fa, title_fa, abstract_fa)
// - Uses `title` (fallback to `talk`) for talk title
// - Robust photo path for FA pages
// - Link speaker name if `url` exists
// - Respect `show === false`
// - Role badge (Keynote / Contributed)
// - View abstract -> abstracts.html#slug (opens in new tab)

document.addEventListener("DOMContentLoaded", async function () {
  const grid = document.querySelector(".speakers-grid");
  if (!grid) return;

  const isFA = document.documentElement.lang === "fa" || location.pathname.includes("/fa/");
  const dataPath = isFA ? "../assets/data/speakers.json" : "assets/data/speakers.json";

  function mkSlug(s) {
    return (s || "")
      .toString()
      .toLowerCase()
      .replace(/[^\w\u0600-\u06FF]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  try {
    const res = await fetch(dataPath, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const items = Array.isArray(data) ? data : (data.items || []);
    if (!Array.isArray(items)) throw new Error("Invalid speakers.json format");

    if (items.length > 0) {
      grid.querySelectorAll(".speaker.placeholder").forEach(ph => ph.remove());
    } else {
      return;
    }

    items.forEach(item => {
      if (!item || item.show === false) return;

      // Take localized full name, then extract ONLY the first person
      let rawName = isFA
        ? (item.name_fa || item.name || "")
        : (item.name || item.name_fa || "");

      const nameTxt = rawName.split(",")[0].trim();

      const affTxt = isFA
        ? (item.affil_fa || item.affiliation || "")
        : (item.affiliation || item.affil_fa || "");

      const talkTxt = isFA
        ? (item.title_fa || item.title || item.talk || "")
        : (item.title || item.talk || item.title_fa || "");

      const hasAbs = isFA ? !!item.abstract_fa : !!item.abstract;
      const slug = item.slug || mkSlug(nameTxt);

      const card = document.createElement("div");
      card.className = "speaker-card";

      const media = document.createElement("div");
      media.className = "speaker-media";

      const hasPhoto = item.photo && String(item.photo).trim() !== "";
      if (hasPhoto) {
        let src = String(item.photo).trim();
        const isAbsolute =
          /^https?:\/\//i.test(src) ||
          src.startsWith("/") ||
          src.startsWith("./") ||
          src.startsWith("../");

        if (!isAbsolute && src.startsWith("assets/") && isFA) src = "../" + src;

        const img = document.createElement("img");
        img.src = src;
        img.loading = "lazy";
        img.alt = nameTxt
          ? (isFA ? `عکس ${nameTxt}` : `Photo of ${nameTxt}`)
          : (isFA ? "عکس سخنران" : "Speaker photo");
        media.appendChild(img);
      } else {
        const avatar = document.createElement("div");
        avatar.className = "speaker-avatar";
        const initials = (nameTxt || "?")
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map(w => w[0].toUpperCase())
          .join("");
        avatar.textContent = initials || "–";
        media.appendChild(avatar);
      }

      const content = document.createElement("div");
      content.className = "speaker-content";

      const role = (item.role || "").trim().toLowerCase();
      const badge = document.createElement("div");
      badge.className = role === "keynote" ? "badge badge--keynote" : "badge badge--contrib";
      badge.textContent = item.role || "Contributed";
      content.appendChild(badge);

      if (nameTxt) {
        const h3 = document.createElement("h3");
        if (item.url && String(item.url).trim() !== "") {
          const a = document.createElement("a");
          a.href = String(item.url).trim();
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = nameTxt;
          a.className = "speaker-link";
          h3.appendChild(a);
        } else {
          h3.textContent = nameTxt;
        }
        content.appendChild(h3);
      }

      if (affTxt) {
        const p = document.createElement("p");
        p.className = "speaker-affil";
        p.textContent = affTxt;
        content.appendChild(p);
      }

      if (talkTxt) {
        const p = document.createElement("p");
        p.className = "speaker-talk";
        p.textContent = talkTxt;
        content.appendChild(p);
      }

    if (hasAbs) {
  const ctaWrap = document.createElement("div");
  ctaWrap.className = "abstract-cta";

  const a = document.createElement("a");
  a.className = "btn btn-cta btn-xs";
  a.href = `assets/abstracts/${slug}.pdf`;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = isFA ? "دانلود چکیده (PDF)" : "Download abstract (PDF)";

  ctaWrap.appendChild(a);
  content.appendChild(ctaWrap);
}

      card.appendChild(media);
      card.appendChild(content);
      grid.appendChild(card);
    });

  } catch (e) {
    console.error("Failed to load speakers.json:", e);
  }
});
