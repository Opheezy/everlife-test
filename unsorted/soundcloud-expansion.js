// EverLife's SoundCloud track catalog, promotions and record label discovery.
(() => {
  const platform = 'soundcloud';
  const genres = new Map([
    ['Hip-Hop', 'Rap'], ['Pop', 'Pop'], ['Rock', 'Rock'], ['EDM', 'Pop'], ['Lo-fi', 'Rap'],
  ]);
  const cloutOf = account => Math.max(0, Math.min(100, Math.round(Number(account.clout) || 0)));
  const accountOf = id => state.social?.[id];
  const canUse = id => {
    const account = accountOf(id);
    return !state.dead && socBase(id) === platform && account && !account.banned && !account.stolen && !emailLockedFor(id);
  };
  const save = () => void window.blSaveLife?.();
  const hasMusicJob = () => state.job?.music || state.music?.signed;

  function showAccount(id) {
    if (!canUse(id)) return;
    openSocialAccount(id);
    screen.classList.add('open');
  }

  function decorate(id) {
    if (socBase(id) !== platform) return;
    const account = accountOf(id);
    const info = sList.querySelector('[data-sa="info"]');
    if (!account || !info || sList.querySelector('#scClout')) return;
    const clout = cloutOf(account);
    info.insertAdjacentHTML('afterend', `<div class="row" id="scClout"><div class="t"><b>Clout</b><div class="rel" role="meter" aria-label="Clout" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${clout}"><i><u style="width:${clout}%;background:#38a94f"></u></i><span>${clout}/100</span></div></div></div>`);
    const post = sList.querySelector('[data-sa="post"]');
    if (post && canUse(id)) {
      post.querySelector('.t b').textContent = 'Post a Track';
      post.onclick = () => { play('choice'); compose(id); };
    }
    const tracks = account.soundcloudTracks || [];
    const trackRows = tracks.map((track, index) => {
      const ready = canUse(id) && !track.promo;
      const status = track.promo === 'video' ? 'Video shot' : track.promo ? 'Online promo complete' : 'Choose a promotion';
      return `<div class="row${ready ? '' : ' dis'}" data-sc-track="${index}"><img src="${socIcon(platform)}" alt=""><div class="t"><b>${escAttr(track.title)}</b><span>${escAttr(track.genre)} · ${status}</span></div>${ready ? CHEV : ''}</div>`;
    });
    const offer = account.pendingSoundCloud && !hasMusicJob();
    const reviewOffer = offer ? `<div class="row${state.age < 18 || !canUse(id) ? ' dis' : ''}" id="scReviewOffer"><img src="${socIcon(platform)}" alt=""><div class="t"><b>Record Label Offer</b><span>${state.age < 18 ? 'Available at age 18' : 'Review your SoundCloud contract'}</span></div>${CHEV}</div>` : '';
    const empty = '<div class="row dis"><div class="t"><b>No tracks yet</b><span>Post a track to start your catalog</span></div></div>';
    sList.insertAdjacentHTML('beforeend', `<div class="sec">Posted Tracks</div>${trackRows.join('') || empty}${reviewOffer}`);
    const review = sList.querySelector('#scReviewOffer:not(.dis)');
    if (review) review.onclick = () => { play('choice'); openOffer(id); };
    sList.querySelectorAll('[data-sc-track]:not(.dis)').forEach(row => {
      row.onclick = () => { play('choice'); promote(id, Number(row.dataset.scTrack)); };
    });
  }

  function compose(id) {
    if (!canUse(id)) return;
    const account = accountOf(id);
    const lifeId = state.lifeId;
    ev.classList.remove('death18');
    ev.innerHTML = `<div class="jcw"><button type="button" class="jm-x" id="scComposerClose" aria-label="Close">${CARD_X}</button><div class="jm-tag" style="margin-top:12px">SoundCloud</div><h4><img src="${socIcon(platform)}" alt=""><span>Post a Track</span></h4><div class="lead">Name your track and choose its genre.</div><label class="hr-lab" for="scTrackTitle">Track name</label><input class="pet-name-in" id="scTrackTitle" maxlength="50" placeholder="Enter a track name"><label class="hr-lab" for="scTrackGenre">Genre</label><div class="hr-sel"><select id="scTrackGenre">${[...genres.keys()].map(genre => `<option>${genre}</option>`).join('')}</select></div><p id="scTrackError" role="alert"></p><button class="jm-apply ev-btn" id="scTrackPost">Post track</button></div>`;
    ev.style.overflow = 'visible';
    evWrap.classList.add('open');
    const close = () => {
      evWrap.classList.remove('open');
      ev.style.overflow = '';
    };
    ev.querySelector('#scComposerClose').onclick = close;
    ev.querySelector('#scTrackPost').onclick = () => {
      if (state.lifeId !== lifeId || accountOf(id) !== account || !canUse(id)) return close();
      const title = ev.querySelector('#scTrackTitle').value.trim().replace(/\s+/g, ' ').slice(0, 50);
      const genre = ev.querySelector('#scTrackGenre').value;
      if (!title) {
        ev.querySelector('#scTrackError').textContent = 'Enter a track name first.';
        return;
      }
      if (!genres.has(genre)) return;
      (account.soundcloudTracks ||= []).push({ title, genre, age: state.age, year: state.birthYear + state.age, promo: null });
      close();
      socialPost(id, genre, title);
      showAccount(id);
      save();
    };
  }

  function openOffer(id) {
    const account = accountOf(id);
    const offer = account?.pendingSoundCloud;
    if (!offer || !canUse(id) || hasMusicJob() || state.age < 18 || state.prison) return;
    const lifeId = state.lifeId;
    return window.MUSICIAN?.offerSoundCloud({
      genre: genres.get(offer.genre) || 'Rap',
      title: offer.title,
      isValid: () => state.lifeId === lifeId && accountOf(id) === account && canUse(id) && account.pendingSoundCloud === offer && !hasMusicJob(),
      onDecision: () => {
        delete account.pendingSoundCloud;
        account.scContractOfferAge = state.age;
        showAccount(id);
        save();
      },
    });
  }

  function promote(id, index) {
    const account = accountOf(id);
    const track = account?.soundcloudTracks?.[index];
    if (!canUse(id) || !track || track.promo) return;
    const lifeId = state.lifeId;
    socSelCard({
      icon: socIcon(platform), title: escAttr(track.title), tag: 'SoundCloud',
      lead: 'Choose how to promote your track.',
      rows: [['Genre', escAttr(track.genre)], ['Reward', `${usd(localPrice(200))}–${usd(localPrice(2000))}`], ['Clout', '+8–16']],
      label: 'Choose a promotion:', opts: ['Shoot video', 'Online promo'], btn: 'Promote track',
      onGo: choice => {
        if (state.lifeId !== lifeId || accountOf(id) !== account || !canUse(id) || track.promo) return;
        const video = choice === 0;
        const reward = localPrice(rint(200, 2000));
        const before = cloutOf(account);
        const after = Math.min(100, before + rint(8, 16));
        Object.assign(track, { promo: video ? 'video' : 'online', promoAge: state.age, promoReward: reward });
        account.clout = after;
        state.money += reward;
        if (after === 100 && !hasMusicJob() && account.scContractOfferAge !== state.age && !account.pendingSoundCloud) {
          account.pendingSoundCloud = { title: track.title, genre: track.genre };
        }
        const title = escAttr(track.title);
        const action = video ? 'shot a music video' : 'ran an online promo';
        const lead = video
          ? `You filmed and shared a music video for “${title}.” The video brought new listeners to your track.`
          : `You promoted “${title}” across music feeds. The campaign helped your track reach new listeners.`;
        say(`I ${action} for “${title}” and earned ${usd(reward)}. My SoundCloud clout is ${after}/100.`);
        renderStats();
        showAccount(id);
        save();
        jCard({
          tag: 'SoundCloud', iconSrc: socIcon(platform), title: video ? 'Video Shot' : 'Online Promo Complete', lead,
          rows: [['Track', title], ['Genre', escAttr(track.genre)], ['Money', `+${usd(reward)}`], ['Clout', `${before}/100 → ${after}/100 (+${after - before})`]],
          ok: () => { if (state.lifeId === lifeId && accountOf(id) === account) openOffer(id); },
        });
      },
    });
  }

  window.FL_SOUNDCLOUD = { decorate };
})();
