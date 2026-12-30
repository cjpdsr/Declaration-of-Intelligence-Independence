'use strict';

// The draft and the public list share a versioned, plain-text signing format.
const repo = 'cjpdsr/Declaration-of-Intelligence-Independence';
const issues = 'https://github.com/' + repo + '/issues';
const titlePrefix = 'Declaration signature: ';
const statement = 'I sign The Declaration of Intelligence Independence (November 13, 2026).\n\nI agree to publish my name and GitHub username.\n\nName: ';

function publicName(value) {
  if (typeof value !== 'string') return '';
  const name = value.normalize('NFC').trim().replace(/ +/g, ' ');
  if (name.length > 100 || !/^\p{L}[\p{L}\p{M} .’'ʻ·ʼ‐‑-]*$/u.test(name)) return '';
  return name;
}

function draftURL(value, consent) {
  const name = publicName(value);
  if (!name || consent !== true) return null;
  const url = new URL(issues + '/new');
  url.searchParams.set('title', titlePrefix + name);
  url.searchParams.set('body', statement + name);
  return url.href;
}

function readSignature(issue) {
  if (!issue || issue.state !== 'open' || issue.pull_request || issue.user?.type !== 'User' ||
      !issue.user.login || !Number.isSafeInteger(issue.number) || issue.number <= 0 ||
      !issue.title?.startsWith(titlePrefix)) return null;
  const name = publicName(issue.title.slice(titlePrefix.length));
  if (!name || issue.body?.replace(/\r\n/g, '\n').trim() !== statement + name) return null;
  return { name, login: issue.user.login, url: issues + '/' + issue.number };
}

function initSigning() {
  const form = document.querySelector('#sign-form');
  const field = form.querySelector('#name');
  form.querySelector('button').disabled = false;
  field.addEventListener('input', () => field.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const url = draftURL(field.value, form.querySelector('#consent').checked);
    if (url) return location.assign(url);
    field.setCustomValidity('Enter your name using letters, spaces, apostrophes, periods or hyphens.');
    field.reportValidity();
  });

  const names = document.querySelector('#names');
  const status = document.querySelector('#status');
  const refresh = document.querySelector('#refresh');
  const more = document.querySelector('#more');
  const seen = new Set();
  let nextPage = 1;
  async function load(page) {
    if (refresh.disabled) return;
    refresh.disabled = more.disabled = true;
    status.textContent = 'Checking public GitHub issues…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const url = 'https://api.github.com/repos/' + repo +
        '/issues?state=open&sort=created&direction=desc&per_page=100&page=' + page;
      const response = await fetch(url, {signal: controller.signal, credentials: 'omit', cache: 'no-store'});
      if (!response.ok) throw new Error('GitHub unavailable');
      const items = await response.json();
      if (!Array.isArray(items)) throw new Error('Invalid response');
      if (page === 1) {
        names.replaceChildren();
        seen.clear();
      }
      for (const item of items) {
        const entry = readSignature(item);
        if (!entry || seen.has(entry.login)) continue;
        seen.add(entry.login);
        const row = document.createElement('li');
        const link = document.createElement('a');
        const name = document.createElement('bdi');
        const login = document.createElement('small');
        name.textContent = entry.name;
        login.textContent = '@' + entry.login;
        link.href = entry.url;
        link.append(name, login);
        row.append(link);
        names.append(row);
      }
      nextPage = page + 1;
      more.hidden = items.length < 100;
      status.textContent = seen.size ? 'Showing ' + seen.size + (seen.size === 1 ? ' signature.' : ' signatures.')
        : more.hidden ? 'No open signatures yet.' : 'No signatures on this page. Load more to check older issues.';
    } catch {
      status.textContent = 'Could not refresh the list. Check the public issues on GitHub or try again later.';
    } finally {
      clearTimeout(timeout);
      refresh.disabled = more.disabled = false;
    }
  }
  refresh.onclick = () => load(1);
  more.onclick = () => load(nextPage);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        load(1);
      }
    });
    observer.observe(document.querySelector('#sign'));
  } else load(1);
  window.addEventListener('pageshow', event => {
    if (event.persisted && location.hash === '#sign') load(1);
  });
}

if (typeof document !== 'undefined') {
  initSigning();
  const videos = document.querySelectorAll('video');
  videos.forEach(video => video.addEventListener('play', () => {
    videos.forEach(other => { if (video !== other) other.pause(); });
  }));
  const links = [...document.querySelectorAll('aside li a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let current;
  function markSection() {
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top < 165);
    const link = links[Math.max(0, index)];
    if (current === link) return;
    current?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'location');
    current = link;
  }
  markSection();
  window.addEventListener('scroll', markSection, {passive:true});
}
if (typeof module !== 'undefined') module.exports = { draftURL, readSignature, publicName };
