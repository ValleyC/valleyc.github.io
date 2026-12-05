(() => {
  'use strict';

  const key = 'sydney-itinerary-2026-v1';
  const kinds = ['Presentation','Poster','Tutorial','Talk','Workshop','Expo','Networking','Careers','Food','Travel','Personal'];
  const sections = ['All topics','Chip design','Diffusion','Optimization','Graphs','Agents','Networking','Careers','Food'];
  const startDay = '2026-12-06';
  const days = Array.from({length:7}, (_, i) => `2026-12-${String(i + 6).padStart(2, '0')}`);
  const phases = ['Expo','Tutorials','Main conference','Main conference','Main conference','Workshops','Workshops'];
  const weekday = new Intl.DateTimeFormat('en-AU',{weekday:'short',timeZone:'UTC'});
  const heading = new Intl.DateTimeFormat('en-AU',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  const dayNumber = new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'short',timeZone:'UTC'});
  const $ = selector => document.querySelector(selector);
  const options = values => values.map(value => `<option>${esc(value)}</option>`).join('');
  const icon = name => `<span data-icon="${name}" aria-hidden="true"></span>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const deepCopy = value => JSON.parse(JSON.stringify(value));
  const localDate = value => new Date(`${value}T12:00:00Z`);
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(localDate(value).getTime()) && localDate(value).toISOString().slice(0,10) === value;
  const validTime = value => !value || /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
  const safeLink = value => { try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } };
  const makeID = () => window.crypto?.randomUUID?.() ?? `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const ordering = (a,b) => a.date.localeCompare(b.date) || (a.start || '00:00').localeCompare(b.start || '00:00') || a.title.localeCompare(b.title);
  const required = item => item && typeof item.title === 'string' && item.title.trim() && validDate(item.date) && validTime(item.start) && validTime(item.end) && (!item.end || (item.start && item.end > item.start));

  function sanitize(items) {
    const seen = new Set();
    if (!Array.isArray(items) || items.length > 2000 || !items.every(required)) throw new Error('This file is not a valid itinerary.');
    return items.map(item => {
      let id = typeof item.id === 'string' && /^[a-z\d-]{1,120}$/i.test(item.id) ? item.id : makeID();
      if (seen.has(id)) id = makeID();
      seen.add(id);
      const text = (value, limit) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
      return {id, title:text(item.title,180),date:item.date,start:item.start||'',end:item.end||'',kind:kinds.includes(item.kind)?item.kind:'Personal',
        location:text(item.location,160), notes:text(item.notes,1200), link:safeLink(item.link), planned:Boolean(item.planned),
        tags:Array.isArray(item.tags)?item.tags.filter(tag=>sections.includes(tag)&&tag!=='All topics'):[],
        access:text(item.access,100), food:text(item.food,100), foodTone:item.foodTone==='free'?'free':'warm', source:text(item.source,48),
        picks:Array.isArray(item.picks)?item.picks.slice(0,10).filter(p=>p&&typeof p.title==='string').map(p=>({title:text(p.title,220),link:safeLink(p.link),note:text(p.note,300)})):[]};
    });
  }

  const recommended = sanitize(window.SYDNEY_RECOMMENDATIONS);
  const recommendedIDs = new Set(recommended.map(item=>item.id));
  const seed = [...recommended, ...sanitize(window.SYDNEY_EVENTS).filter(item=>!recommendedIDs.has(item.id)).map(item=>({...item,planned:false}))];
  let items = deepCopy(seed);
  try { const saved = localStorage.getItem(key); if (saved) items = sanitize(JSON.parse(saved)); } catch { /* A corrupt or unavailable store leaves the seed intact. */ }
  const sydneyDate = new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const requestedDay = new URLSearchParams(location.search).get('day');
  let activeDay = days.includes(requestedDay) ? requestedDay : days.includes(sydneyDate) ? sydneyDate : startDay;
  let view = 'recommended';
  let selected = '';
  let editSource;
  let statusTimer;
  const form = $('#event-form');
  const formFields = form.elements;
  const dialog = $('#editor');
  const list = $('#agenda-list');
  const topic = $('#topic');
  const query = $('#query');
  const meal = $('#meal');
  const fileInput = $('#backup-file');
  const fileMenu = $('#file-menu');
  formFields.kind.innerHTML = options(kinds);
  topic.innerHTML = options(sections);

  function message(value) {
    clearTimeout(statusTimer);
    $('#status').textContent = value;
    statusTimer = setTimeout(() => { $('#status').textContent = ''; }, 4800);
  }

  function persist(value) {
    try { localStorage.setItem(key, JSON.stringify(items)); message(value); }
    catch { message('Browser storage is unavailable. Export a backup to keep these edits.'); }
  }

  const label = (value,tone='') => value ? `<span class="tag ${tone}">${esc(value)}</span>` : '';
  const loc = text => text ? `<p class="place">${icon('map-pin')}<span>${esc(text)}</span></p>` : '';
  function external(href,labelText,classes='') {
    return href ? `<a class="${classes}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(labelText)}</a>` : '';
  }

  function overlaps(item) {
    if (!item.start || !item.end) return [];
    return items.filter(other => other.id !== item.id && other.planned && other.date === item.date && other.start && other.end && item.start < other.end && other.start < item.end);
  }

  function renderDates() {
    const extra = view === 'recommended' ? [] : items.filter(item=>view==='discover'||item.planned).map(item=>item.date);
    const seen = [...new Set([...days,...extra, ...(activeDay === 'all' ? [] : [activeDay])])].sort();
    $('#days').innerHTML = `<button class="day-button" type="button" data-day="all" aria-pressed="${activeDay==='all'}">${icon('calendar-days')}<small>All days</small></button>` + seen.map(date=>{
      const isKey = items.some(item=>item.id === 'edisco' && item.date === date) ? ' data-key-day' : '';
      const d = localDate(date);
      return `<button type="button" class="day-button" data-day="${date}"${isKey} aria-pressed="${activeDay===date}"><small>${weekday.format(d)}</small><b>${dayNumber.format(d)}</b></button>`;
    }).join('');
  }

  function renderAnchor() {
    const item = items.find(item=>item.id==='edisco');
    const base = seed.find(item=>item.id==='edisco');
    if (!base) return;
    const show = item ?? base;
    const times = show.start ? ` · ${esc(show.start)}${show.end ? `–${esc(show.end)}` : ''}` : '';
    $('#poster-anchor').innerHTML = `<p class="eyebrow">PRESENTATION HIGHLIGHT</p><h2>EDISCO poster</h2><p>${esc(heading.format(localDate(show.date)))}${times}</p><p>${esc(show.location)}</p>${external(base.link,'Official poster listing')}`;
  }

  const sessionDetails = window.SYDNEY_SESSION_DETAILS || {};
  const paperAuthors = window.SYDNEY_PAPER_AUTHORS || {};
  const pickAuthors = pick => paperAuthors[pick.link?.match(/\/(?:poster|oral)\/(\d+)\/?$/)?.[1]];
  function searchText(item) {
    const details = sessionDetails[item.id] || {};
    return [item.title,item.notes,item.kind,item.location,item.food,...item.tags,details.overview,
      ...(details.credits||[]).map(([,value])=>value), ...(details.parts||[]).flatMap(part=>[part.topic,part.people]),
      ...item.picks.flatMap(pick=>[pick.title,pickAuthors(pick)])].join(' ').toLocaleLowerCase();
  }

  function renderDetails(item, details) {
    const credits = details.credits?.length ? `<dl class="event-credits" lang="zh-CN">${details.credits.map(([name,value])=>`<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>` : '';
    const parts = details.parts?.length ? `<details class="poster-picks event-parts" lang="zh-CN"><summary>${esc(details.label)}</summary><ul>${details.parts.map(part=>`<li>${part.time?`<strong class="part-time">${esc(part.time)}</strong> `:''}${external(safeLink(part.link),part.topic)||esc(part.topic)}${part.people?`<span class="part-people">${esc(part.people)}</span>`:''}</li>`).join('')}</ul></details>` : '';
    const listed = new Set((details.parts||[]).map(part=>part.link));
    const picks = item.picks.filter(pick=>!listed.has(pick.link));
    const papers = picks.length ? `<details class="poster-picks event-parts" lang="zh-CN"><summary>展开 ${picks.length} 篇推荐论文与作者</summary><ul>${picks.map(pick=>{
      const authors = pickAuthors(pick);
      return `<li>${external(pick.link,pick.title)||esc(pick.title)}${pick.note?` <span>${esc(pick.note)}</span>`:''}${authors?`<span class="part-people">作者：${esc(authors)}</span>`:''}</li>`;
    }).join('')}</ul></details>` : '';
    const links = details.links?.length ? `<div class="event-references">${details.links.map(([title,url])=>external(safeLink(url),title,'source-link')).join('')}</div>` : '';
    return {credits, parts, papers, links};
  }

  function row(item) {
    const planned = Boolean(items.find(entry=>entry.id===item.id)?.planned);
    const conflicts = view==='recommended'||!planned ? [] : overlaps(item);
    const conflictLabel = conflicts.length ? `<span class="tag conflict" title="${esc(conflicts.map(x=>x.title).join(', '))}">Overlap</span>` : '';
    const details = sessionDetails[item.id] || {};
    const {credits, parts, papers, links} = renderDetails(item,details);
    const defaultNote = recommended.find(event=>event.id===item.id)?.notes;
    const notes = [details.overview, (!details.overview||item.notes!==defaultNote) && item.notes].filter(Boolean).map(value=>`<p class="note">${esc(value)}</p>`).join('');
    const toggleText = planned ? 'Remove from My plan' : 'Add to My plan';
    return `<article class="event-row" data-kind="${esc(item.kind)}" data-event="${esc(item.id)}"><div class="event-time">${esc(item.start||'Flexible')}${item.end?`<small>to ${esc(item.end)}</small>`:''}</div><div class="event-body"><div class="tags">${label(item.kind,item.kind==='Presentation'?'warm':'')}${view==='recommended'&&!item.planned?label('备选','warm'):''}${label(item.food,item.foodTone)}${label(item.access,'warm')}${conflictLabel}</div><h3>${esc(item.title)}</h3>${loc(item.location)}${credits}${notes}${parts}${papers}${external(item.link,item.source||'Event details','source-link')}${links}</div><div class="row-actions"><button class="icon-button ${planned?'chosen':''}" type="button" title="${toggleText}" aria-label="${toggleText}" aria-pressed="${planned}" data-action="toggle">${icon(planned?'bookmark-check':'bookmark-plus')}</button><button class="icon-button" type="button" title="Edit event" aria-label="Edit event" data-action="edit">${icon('pencil')}</button></div></article>`;
  }

  function renderList() {
    const inScope = item=>activeDay==='all'||item.date===activeDay;
    const catalog = [...items, ...recommended.filter(seed=>!items.some(item=>item.id===seed.id)).map(item=>({...item,planned:false}))];
    const inDay = (view==='recommended'?recommended:view==='discover'?catalog:items).filter(inScope);
    $('#plan-count').textContent = items.filter(item=>inScope(item)&&item.planned).length;
    $('#discover-count').textContent = catalog.filter(inScope).length;
    $('#phase').textContent = activeDay === 'all' ? '6–12 December · AEDT' : `${phases[days.indexOf(activeDay)] || 'Personal itinerary'} · AEDT`;
    $('#day-heading').textContent = activeDay === 'all' ? 'Full itinerary' : heading.format(localDate(activeDay));
    document.querySelectorAll('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
    $('#discover-tools').hidden=view!=='discover';
    $('#meal-controls').hidden=topic.value!=='Food';
    const search = query.value.trim().toLocaleLowerCase();
    const foodMatch = item => topic.value!=='Food'||meal.value==='all'||(meal.value==='paid' ? item.food==='Paid backup' : Boolean(item.food&&item.foodTone==='free'&&(meal.value!=='meal'||/breakfast|brunch|lunch|dinner|burrito|bbq|grab-and-go meal|早餐|午餐|晚餐/i.test(item.food))));
    const discoverMatch = item => (topic.value==='All topics'||item.tags.includes(topic.value)||item.kind===topic.value) && foodMatch(item) && (!search||searchText(item).includes(search));
    const found = inDay.filter(item=>view==='recommended' || (view==='plan' ? item.planned : discoverMatch(item))).sort(ordering);
    if (!found.length) {
      list.innerHTML = view === 'plan' ? `<div class="empty"><p>No planned events for this view.</p><button type="button" class="button subtle" data-action="discover">Browse events</button></div>` : `<div class="empty"><p>No matching events.</p><button type="button" class="button subtle" data-action="clear">Clear filters</button></div>`;
      return;
    }
    const groups = new Map();
    for (const item of found) { if (!groups.has(item.date)) groups.set(item.date, []); groups.get(item.date).push(item); }
    list.innerHTML = [...groups].map(([date,group])=>`<div class="day-group">${activeDay==='all'?`<h3 class="group-title">${esc(heading.format(localDate(date)))}</h3>`:''}${group.map(row).join('')}</div>`).join('');
  }

  function icons() { window.lucide?.createIcons({nameAttr:'data-icon',attrs:{'aria-hidden':'true'}}); }
  function render() { renderDates(); renderAnchor(); renderList(); icons(); }
  function listOnly() { renderList(); icons(); }

  function openEditor(item) {
    selected = item?.id || '';
    editSource = item;
    $('#editor-title').textContent = item ? 'Edit event' : 'Add event';
    form.reset();
    formFields.title.value = item?.title || '';
    formFields.date.value = item?.date || (activeDay==='all'?startDay:activeDay);
    formFields.start.value = item?.start || '';
    formFields.end.value = item?.end || '';
    formFields.kind.value = item?.kind || 'Personal';
    formFields.location.value = item?.location || '';
    formFields.notes.value = item?.notes || '';
    formFields.link.value = item?.link || '';
    formFields.planned.checked = item?.planned ?? true;
    form.querySelector('[data-action="remove"]').hidden = !items.some(entry=>entry.id===selected);
    $('#edit-notice').hidden = true;
    dialog.showModal();
    formFields.title.focus();
  }

  form.addEventListener('submit',event=>{
    event.preventDefault();
    const original = items.find(item=>item.id===selected);
    const entry = {...editSource,id:selected||makeID(),title:formFields.title.value.trim(),date:formFields.date.value,
      start:formFields.start.value,end:formFields.end.value,kind:formFields.kind.value,location:formFields.location.value.trim(),notes:formFields.notes.value.trim(),link:formFields.link.value.trim(),planned:formFields.planned.checked};
    const notice = $('#edit-notice');
    if (!required(entry) || (entry.link && !safeLink(entry.link))) { notice.textContent='Enter a title, a valid date, an end time after the start, and an HTTP(S) link if provided.'; notice.hidden=false; return; }
    const clean = sanitize([entry])[0];
    items = original ? items.map(item=>item.id===clean.id?clean:item) : [...items,clean];
    if (activeDay!=='all') activeDay=clean.date;
    if (clean.planned) view='plan';
    else {view='discover'; query.value=''; topic.value='All topics';}
    dialog.close(); persist('Event saved.'); render();
  });

  function download(text, type, name) {
    const url=URL.createObjectURL(new Blob([text],{type}));
    const a=document.createElement('a'); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),15000);
    fileMenu.open=false;
  }

  const icalText = value => String(value??'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,m=>`\\${m}`);
  const icalDay = value => value.replace(/-/g,'');
  const nextDay = value => new Date(localDate(value).getTime()+86400000).toISOString().slice(0,10);
  function foldLine(line) {
    const utf8 = new TextEncoder();
    let result='', part='', size=0;
    for (const char of line) {const bytes=utf8.encode(char).length;if(size+bytes>75){result+=`${part}\r\n`;part=' ';size=1;}part+=char;size+=bytes;}
    return result+part;
  }
  function calendar() {
    const plan=items.filter(item=>item.planned).sort(ordering);
    if (!plan.length) {message('No planned events to export.'); return;}
    const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sydney Itinerary//NeurIPS 2026//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:NeurIPS Sydney 2026','X-WR-TIMEZONE:Australia/Sydney'];
    const stamp = new Date().toISOString().replace(/[:-]|\.\d{3}/g,'');
    const timezone = new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',timeZoneName:'longOffset'});
    const utc = (date,time) => {
      const guess = new Date(`${date}T${time}:00+11:00`);
      const offset = timezone.formatToParts(guess).find(part=>part.type==='timeZoneName').value.replace('GMT','');
      return new Date(`${date}T${time}:00${offset}`).toISOString().replace(/[:-]|\.\d{3}/g,'');
    };
    for (const item of plan) {
      out.push('BEGIN:VEVENT',`UID:${item.id}@sydney-itinerary`,`DTSTAMP:${stamp}`,`SUMMARY:${icalText(item.title)}`);
      if (item.start) {out.push(`DTSTART:${utc(item.date,item.start)}`); if(item.end) out.push(`DTEND:${utc(item.date,item.end)}`);}
      else out.push(`DTSTART;VALUE=DATE:${icalDay(item.date)}`,`DTEND;VALUE=DATE:${icalDay(nextDay(item.date))}`);
      if(item.location) out.push(`LOCATION:${icalText(item.location)}`);
      if(item.notes||item.access||item.food) out.push(`DESCRIPTION:${icalText([item.notes,item.access,item.food].filter(Boolean).join('\n'))}`);
      if(item.link) out.push(`URL:${item.link}`);
      out.push('END:VEVENT');
    }
    out.push('END:VCALENDAR','');download(out.map(foldLine).join('\r\n'),'text/calendar;charset=utf-8','NeurIPS-Sydney-2026.ics');
  }

  fileInput.addEventListener('change',async()=>{
    const file=fileInput.files[0];if(!file)return;
    try {
      if(file.size>2_000_000)throw new Error('The backup exceeds 2 MB.');
      const data=JSON.parse(await file.text());
      if(data.version!==1) throw new Error('Unrecognized itinerary backup version.');
      const restored=sanitize(data.items);
      if(window.confirm('Replace this browser’s itinerary with the selected backup?')){items=restored;persist('Backup restored.');render();}
    } catch(error){message(error.message||'Could not restore this backup.');}
    fileInput.value='';
  });
  let scrollToAgenda = () => $('.section-top').scrollIntoView({block:'nearest'});
  query.addEventListener('input',listOnly);
  topic.addEventListener('change',()=>{meal.value='all';listOnly();});
  meal.addEventListener('change',listOnly);
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(fileMenu.open && !fileMenu.contains(event.target))fileMenu.open=false;
    if(!button)return;
    if(button.dataset.day){activeDay=button.dataset.day;renderDates();listOnly();$('#days').querySelector(`[data-day="${activeDay}"]`)?.focus({preventScroll:true});return;}
    if(button.hasAttribute('data-jump-poster')){view='recommended';activeDay='2026-12-08';render();$('[data-event="edisco"]')?.scrollIntoView({block:'start'});return;}
    if(button.dataset.view){view=button.dataset.view;if(view==='recommended'&&activeDay!=='all'&&!days.includes(activeDay))activeDay=startDay;render();return;}
    if(button.dataset.topic){activeDay='all';view='discover';query.value='';topic.value=button.dataset.topic;meal.value=button.dataset.mealFilter||'all';render();scrollToAgenda();return;}
    const action=button.dataset.action;
    if(!action)return;
    const current=button.closest('[data-event]');
    const eventID=current?.dataset.event;
    const saved=items.find(item=>item.id===eventID);
    const suggestion=recommended.find(item=>item.id===eventID);
    const item=view==='recommended' ? suggestion : saved||suggestion;
    if(action==='new')openEditor();
    else if(action==='edit'&&item)openEditor({...item,planned:saved?.planned??true});
    else if(action==='toggle'&&item){
      const entry=saved||{...item,planned:false};
      if(!saved)items.push(entry);
      entry.planned=!entry.planned;
      const conflict=entry.planned && overlaps(entry).length;
      persist(entry.planned?(conflict?'Added. This overlaps another planned event.':'Added to My plan.'):'Removed from My plan.');listOnly();
    }
    else if(action==='close')dialog.close();
    else if(action==='remove'&&selected&&window.confirm('Delete this event from both My plan and Discover?')){items=items.filter(x=>x.id!==selected);dialog.close();persist('Event deleted.');render();}
    else if(action==='ics')calendar();
    else if(action==='backup')download(JSON.stringify({version:1,items},null,2),'application/json','sydney-itinerary-backup.json');
    else if(action==='import'){fileMenu.open=false;fileInput.click();}
    else if(action==='discover'){view='discover';listOnly();}
    else if(action==='clear'){query.value='';topic.value='All topics';meal.value='all';listOnly();}
  });
  render();
})();
