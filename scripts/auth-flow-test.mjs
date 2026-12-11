import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';

const origin = 'https://bhflashcards.no';
const message = /Sjekk nettforbindelsen/;
const storageKey = 'bhflashcards.signupNext';
const user = { user: { email: 'student@example.test' } };
const noop = () => {};
const submit = { preventDefault: noop };

function page(path, url) {
  const html = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
  const document = dom.window.document;
  const scripts = [...document.scripts].filter((script) => !script.src).map((script) => script.textContent);
  return { dom, document, scripts };
}

function authPage(path, url, auth = {}) {
  const { dom, document, scripts } = page(path, url);
  const redirects = [];
  const target = new URL(url);
  target.replace = (value) => redirects.push(value);
  const ctx = vm.createContext({
    window: {
      location: target,
      localStorage: dom.window.localStorage,
      supabase: {
        createClient: () => ({
          auth: {
            getSession: async () => ({ data: { session: null } }),
            onAuthStateChange: noop,
            ...auth,
          },
        }),
      },
    },
    document,
    URL,
    URLSearchParams,
    setInterval: () => 1,
    clearInterval: noop,
  });
  vm.runInContext(scripts.at(-1), ctx);
  const get = (id) => document.getElementById(id);
  return { dom, ctx, get, redirects };
}

function fillRegistration(get) {
  get('regEmail').value = 'student@example.test';
  get('regPassword').value = 'test-password';
  get('regConfirm').value = 'test-password';
}

async function finishCallback(url, session, pending = null) {
  const { dom, scripts } = page('flashcards/index.html', url);
  const redirects = [];
  const location = new URL(url);
  location.replace = (value) => redirects.push(value);
  const localStorage = dom.window.localStorage;
  if (pending) localStorage.setItem(storageKey, JSON.stringify(pending));
  await vm.runInNewContext(scripts[0], {
    window: { location, localStorage },
    AuthGuard: { requireAuth: async () => session },
    URL,
    URLSearchParams,
  });
  const intent = localStorage.getItem(storageKey);
  dom.window.close();
  return { redirects, intent };
}

const landing = page('index.html', `${origin}/`);
landing.dom.window.eval(landing.scripts.at(-1));
const onlineLinks = [...landing.document.querySelectorAll('[data-login-next]')];
const newAccounts = onlineLinks.filter((link) => link.textContent.includes('Kom i gang gratis'));
assert.equal(newAccounts.length, 2);
for (const link of newAccounts) {
  const url = new URL(link.href);
  assert.equal(url.searchParams.get('mode'), 'register');
  assert.equal(url.searchParams.get('next'), `${origin}/user/index.html`);
  const form = authPage('login.html', url.href);
  assert.equal(form.get('formRegister').style.display, 'block');
  assert.equal(form.get('formLogin').style.display, 'none');
  form.dom.window.close();
}
const signInLink = onlineLinks.find((link) => link.textContent.includes('Logg inn'));
assert.equal(new URL(signInLink.href).searchParams.has('mode'), false);
const signIn = authPage('login.html', signInLink.href);
assert.notEqual(signIn.get('formLogin').style.display, 'none');
signIn.dom.window.close();
landing.dom.window.close();

const deepLink = '/subject/?id=met3#notater';
const returnPage = new URL('/login.html?mode=register', origin);
returnPage.searchParams.set('next', deepLink);
const mailTargets = [];
const verification = authPage('login.html', returnPage.href, {
  signUp: async ({ options }) => {
    mailTargets.push(options.emailRedirectTo);
    return { data: { user: {} } };
  },
  resend: async ({ options }) => {
    mailTargets.push(options.emailRedirectTo);
    return {};
  },
});
fillRegistration(verification.get);
await verification.ctx.handleRegister(submit);
assert.equal(verification.get('verifyMsg').style.display, 'block');
verification.get('resendBtn').disabled = false;
await verification.ctx.handleResend();
assert.equal(mailTargets.length, 2);
assert.equal(mailTargets[0], mailTargets[1]);
const callback = new URL(mailTargets[0]);
assert.equal(callback.href, `${origin}/flashcards/`);
const pending = JSON.parse(verification.dom.window.localStorage.getItem(storageKey));
assert.equal(pending.email, 'student@example.test');
assert.equal(pending.next, origin + deepLink);
const verifyLink = `${callback.href}#type=signup`;
assert.deepEqual((await finishCallback(verifyLink, null, pending)).redirects, []);
assert.deepEqual((await finishCallback(callback.href, user, pending)).redirects, []);
assert.deepEqual((await finishCallback(verifyLink, user)).redirects, []);
const matched = await finishCallback(verifyLink, user, pending);
assert.deepEqual(matched.redirects, [origin + deepLink]);
assert.equal(matched.intent, null);
assert.deepEqual(
  (await finishCallback(verifyLink, { user: { email: 'someone@example.test' } }, pending)).redirects,
  [],
);
const expired = await finishCallback(verifyLink, user, { ...pending, expiresAt: Date.now() - 1 });
assert.deepEqual(expired.redirects, []);
assert.equal(expired.intent, null);
verification.dom.window.close();

const badTargets = ['https://outside.example/test', `blob:${origin}/test`];
for (const badTarget of badTargets) {
  const url = new URL(returnPage);
  url.searchParams.set('next', badTarget);
  const blocked = authPage('login.html', url.href, { signUp: async () => ({ data: { user: {} } }) });
  fillRegistration(blocked.get);
  await blocked.ctx.handleRegister(submit);
  assert.equal(blocked.dom.window.localStorage.getItem(storageKey), null);
  blocked.dom.window.close();
  const stored = await finishCallback(verifyLink, user, { ...pending, next: badTarget });
  assert.deepEqual(stored.redirects, []);
}

const rejects = async () => {
  throw new TypeError('request rejected');
};
const offline = authPage('login.html', returnPage.href, {
  getSession: rejects,
  signInWithPassword: rejects,
  signUp: rejects,
  resetPasswordForEmail: rejects,
  resend: rejects,
});
fillRegistration(offline.get);
for (const [handler, button, error] of [
  ['handleLogin', 'loginBtn', 'loginErr'],
  ['handleRegister', 'regBtn', 'regErr'],
  ['handleForgot', 'forgotBtn', 'forgotErr'],
  ['handleResend', 'resendBtn', 'verifyStatus'],
]) {
  await offline.ctx[handler](submit);
  assert.match(offline.get(error).textContent, message);
  assert.equal(offline.get(button).disabled, false);
}
offline.dom.window.close();
const retryable = authPage('login.html', returnPage.href, {
  resend: async () => ({ error: { name: 'AuthRetryableFetchError', message: 'Service unavailable' } }),
});
fillRegistration(retryable.get);
await retryable.ctx.handleResend();
assert.match(retryable.get('verifyStatus').textContent, message);
assert.equal(retryable.get('resendBtn').disabled, false);
retryable.dom.window.close();

const welcome = authPage('login.html', returnPage.href, {
  signInWithPassword: async () => ({ data: { session: { user: {} } } }),
});
await welcome.ctx.handleLogin(submit);
assert.deepEqual(welcome.redirects, [origin + deepLink]);
welcome.dom.window.close();

const reset = authPage('reset-password.html', `${origin}/reset-password.html`, {
  getSession: async () => ({ data: { session: { user: { email: 'student@example.test' } } } }),
  updateUser: rejects,
});
reset.get('newPassword').value = 'test-password';
reset.get('newConfirm').value = 'test-password';
await reset.ctx.handleReset(submit);
assert.match(reset.get('resetErr').textContent, message);
assert.equal(reset.get('resetBtn').disabled, false);
reset.dom.window.close();

console.log(
  'Auth flow passed: landing CTA, signup and resend callback, session and destination validation, and form retries.',
);
