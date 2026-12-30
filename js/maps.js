/* ==========================================================================
   Dhamma Alin Yaung — Interactive 3-Branch Google Map Switcher
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const BRANCHES = {
    paung: {
      nameEn: 'Nat Kyi Chaung Sanctuary (Paung)',
      nameMy: 'ဓမ္မအလင်းရောင်ကျောင်း၊ ဖားအောက်ရိပ်သာ (ပေါင်မြို့နယ်)',
      addressEn: 'PH55+9GV, Yay Twin Gone, Kawt Ka Daik Village Tract, Paung Township, Mon State',
      addressMy: 'PH55+9GV၊ ရေတွင်းကုန်း၊ ကော့ကဒိုက်ကျေးရွာအုပ်စု၊ ပေါင်မြို့နယ်၊ မွန်ပြည်နယ်',
      coords: '16.7084837, 97.5587919',
      mapsUrl: 'https://maps.app.goo.gl/ozGnzq2En5vgAoDr8',
      embedUrl: 'https://maps.google.com/maps?q=16.7084837,97.5587919&z=16&output=embed'
    },
    motetama: {
      nameEn: 'Moke Ta Ma Sanctuary (Mottama)',
      nameMy: 'ဓမ္မအလင်းရောင် ဗုဒ္ဓသာသနာ့ရိပ်သာ (၃) — သိမ်တော် (မုတ္တမ)',
      addressEn: 'GJP4+PCG, Mottama, Paung Township, Mon State',
      addressMy: 'GJP4+PCG၊ မုတ္တမ၊ ပေါင်မြို့နယ်၊ မွန်ပြည်နယ်',
      coords: '16.5368086, 97.6060829',
      mapsUrl: 'https://maps.app.goo.gl/gFjG9yCZAwEL2ymC6',
      embedUrl: 'https://maps.google.com/maps?q=16.5368086,97.6060829&z=16&output=embed'
    },
    yangon: {
      nameEn: 'North Okkalapa Sanctuary (Yangon)',
      nameMy: 'ဖားအောက်တောရ ဗုဒ္ဓသာသနာ့ရိပ်သာ (မြောက်ဥက္ကလာပ)',
      addressEn: 'V4MX+4X8, near Thudhamma Rd & Shwe Bhone Pwint Pagoda St, North Okkalapa, Yangon',
      addressMy: 'V4MX+4X8၊ သုဓမ္မာလမ်းနှင့် ရွှေဘုန်းပွင့်ဘုရားလမ်းအနီး၊ မြောက်ဥက္ကလာပမြို့နယ်၊ ရန်ကုန်',
      coords: '16.8827903, 96.1499575',
      mapsUrl: 'https://maps.app.goo.gl/2dKxYY3zq4Xt2a2r9',
      embedUrl: 'https://maps.google.com/maps?q=16.8827903,96.1499575&z=16&output=embed'
    }
  };

  const branchCards = document.querySelectorAll('[data-branch-select]');
  const mapFrame = document.getElementById('branch-map-frame');
  const mapTitle = document.getElementById('branch-map-title');
  const mapCoords = document.getElementById('branch-map-coords');
  const mapLink = document.getElementById('branch-map-link');
  let activeBranchKey = 'paung';

  const renderBranch = (key, reloadFrame) => {
    const b = BRANCHES[key];
    if (!b) return;
    activeBranchKey = key;
    const isMy = document.documentElement.lang === 'my';

    branchCards.forEach((card) => {
      const active = card.getAttribute('data-branch-select') === key;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-pressed', String(active));
    });

    if (mapTitle) mapTitle.textContent = isMy ? b.nameMy : b.nameEn;
    if (mapCoords) mapCoords.textContent = `${isMy ? b.addressMy : b.addressEn}  •  ${b.coords}`;
    if (mapLink) mapLink.href = b.mapsUrl;
    if (mapFrame && reloadFrame) {
      mapFrame.src = b.embedUrl;
      mapFrame.title = isMy ? b.nameMy : b.nameEn;
    }
  };

  if (branchCards.length && mapFrame) {
    branchCards.forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-branch-select');
        renderBranch(key, key !== activeBranchKey);
      });
    });

    const initialHash = window.location.hash.replace('#', '');
    if (BRANCHES[initialHash]) {
      renderBranch(initialHash, true);
    } else {
      renderBranch('paung', false);
    }

    document.addEventListener('langchange', () => renderBranch(activeBranchKey, false));
  }
});
