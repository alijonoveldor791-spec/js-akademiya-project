import { escapeHTML as e } from '../components/lessonText.js';
import { navigateTo } from '../lib/router.js';
import { currentUser, loadTeacherSession, loginAccount, googleConfig, googleSignIn, completeGooglePassword, logoutTeacher } from '../services/authService.js';

let googleScript;
const eyeIcon = visible => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${visible ? '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.8 10.8 0 0 1 12 5c7 0 10 7 10 7a17.2 17.2 0 0 1-3.1 4.1M6.5 6.5A17.8 17.8 0 0 0 2 12s3 7 10 7a10.7 10.7 0 0 0 5.5-1.5"/>' : '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'}</svg>`;

function addPasswordToggles(container) {
  container.querySelectorAll('input[type="password"]').forEach(input => {
    const wrap = document.createElement('span');
    wrap.className = 'auth-password-field';
    input.before(wrap);
    wrap.append(input);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'auth-password-toggle';
    button.setAttribute('aria-label', 'Parolni ko‘rsatish');
    button.setAttribute('aria-pressed', 'false');
    button.title = 'Parolni ko‘rsatish';
    button.innerHTML = eyeIcon(false);
    button.onclick = () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(visible));
      const label = visible ? 'Parolni yashirish' : 'Parolni ko‘rsatish';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.innerHTML = eyeIcon(visible);
    };
    wrap.append(button);
  });
}

function loadGoogle() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google);
  if (!googleScript) {
    googleScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.google);
      script.onerror = () => {
        script.remove();
        googleScript = null;
        reject(Error('Google yuklanmadi. Internet aloqasini tekshiring.'));
      };
      document.head.append(script);
    });
  }
  return googleScript;
}

export function mountAuthPage(container, { notify }) {
  let destroyed = false, revision = 0;
  const mode = new URLSearchParams(location.search).get('mode') || 'login';
  const errorMessage = message => {
    const node = container.querySelector('[data-auth-error]');
    if (node) node.textContent = message;
  };
  const success = profile => {
    if (destroyed) return;
    notify(`Xush kelibsiz, ${profile.name}!`);
    navigateTo(profile.role === 'admin' ? '/teacher' : '/dashboard');
  };

  function draw(profile = null) {
    if (profile) {
      container.innerHTML = `
        <main class="auth-page auth-shell-single">
          <section class="panel auth-card">
            <span class="learning-label">Faol hisob</span>
            <h1>${e(profile.name)}</h1>
            <p class="muted">${e(profile.email || profile.login || 'Hisobga kirgansiz')}</p>
            <div class="ui-actions">
              <a class="primary-button" href="${profile.role === 'admin' ? '/teacher' : '/dashboard'}" data-route="${profile.role === 'admin' ? '/teacher' : '/dashboard'}">${profile.role === 'admin' ? 'Ustoz paneliga o‘tish' : 'O‘quv paneliga o‘tish'}</a>
              <button class="ghost-button" data-auth-logout>Chiqish</button>
            </div>
          </section>
        </main>`;
      container.querySelector('[data-auth-logout]').onclick = async () => {
        try {
          await logoutTeacher();
          if (!destroyed) draw();
        } catch (error) {
          errorMessage(error.message);
        }
      };
      return;
    }

    if (mode === 'set-password' || mode === 'reset-password') {
      const isReset = mode === 'reset-password';
      container.innerHTML = `
        <main class="auth-page auth-shell-single">
          <section class="panel auth-card">
            <span class="learning-label">JavaScript Akademiya</span>
            <h1>${isReset ? 'Yangi parol o‘rnating' : 'Parol o‘rnating'}</h1>
            <p class="muted">${isReset ? 'Google orqali hisobingizni tasdiqladingiz. Yangi parol kiriting.' : 'Google bilan tasdiqlangan hisobingiz uchun kamida 8 belgili parol yarating.'}</p>
            <form id="setPasswordForm">
              <label>Yangi parol<input name="password" type="password" autocomplete="new-password" required minlength="8" maxlength="256"></label>
              <label>Parolni tasdiqlang<input name="confirmPassword" type="password" autocomplete="new-password" required minlength="8" maxlength="256"></label>
              <p role="alert" class="teacher-error" data-auth-error></p>
              <button type="submit" class="primary-button">Parolni saqlash</button>
            </form>
          </section>
        </main>`;
      addPasswordToggles(container);
      container.querySelector('#setPasswordForm').onsubmit = async event => {
        event.preventDefault();
        const form = event.currentTarget, button = form.querySelector('button[type=submit]'), values = new FormData(form);
        if (values.get('password') !== values.get('confirmPassword')) {
          errorMessage('Parollar bir xil emas.');
          return;
        }
        button.disabled = true;
        errorMessage('');
        try {
          success(await completeGooglePassword(values.get('password'), isReset));
        } catch (error) {
          if (!destroyed) {
            errorMessage(error.message);
            button.disabled = false;
          }
        }
      };
      return;
    }

    const isSignup = mode === 'register', isReset = mode === 'reset';
    const heading = isSignup ? 'O‘quvchi sifatida ro‘yxatdan o‘tish' : isReset ? 'Parolni tiklash' : 'Kirish';
    const description = isSignup
      ? 'Google akkauntingizni tasdiqlang, keyin o‘zingizga parol o‘rnating.'
      : isReset
        ? 'Parolni yangilash uchun Google akkauntingizni qayta tasdiqlang.'
        : 'O‘quvchi yoki ustoz hisobingizga login va parol bilan kiring.';
    const studentControls = isSignup || isReset
      ? `<section class="auth-student"><h2>${isSignup ? 'O‘quvchi ro‘yxati' : 'Google bilan tasdiqlash'}</h2><div class="auth-google" data-google-button></div><p class="muted auth-google-status" data-google-status role="status">Google tugmasi yuklanmoqda…</p></section>`
      : `<section class="auth-student"><h2>O‘quvchi yoki ustoz</h2><form id="accountLoginForm"><label>Login yoki email<input name="login" autocomplete="username" required maxlength="254"></label><label>Parol<input name="password" type="password" autocomplete="current-password" required maxlength="256"></label><p class="teacher-error" role="alert" data-auth-error></p><button type="submit" class="primary-button">Kirish</button></form><div class="auth-links"><a href="/auth?mode=reset" data-route="/auth?mode=reset">Parolni unutdim</a><a href="/auth?mode=register" data-route="/auth?mode=register">O‘quvchi sifatida ro‘yxatdan o‘tish</a></div><div class="auth-divider">Google bilan tezkor kirish</div><div class="auth-google" data-google-button></div><p class="muted auth-google-status" data-google-status role="status">Ixtiyoriy Google kirishi.</p></section>`;

    container.innerHTML = `
      <main class="auth-page">
        <div class="auth-shell">
          <div class="auth-aside">
            <div class="home-kicker">JavaScript Akademiya</div>
            <h2>O‘quv natijalarini saqlang va davom eting</h2>
            <p>Shaxsiy hisob orqali bajarilgan darslar, yechilgan masalalar va test tahlillari barcha qurilmalarda saqlanadi.</p>
            <ul class="auth-highlights">
              <li>
                <strong>53 ta dars va interaktiv muharrir</strong>
                <span>Brauzer ichida JavaScript kodini yozib, darhol natijani ko‘ring.</span>
              </li>
              <li>
                <strong>Mavzuli testlar va zaif joylar tahlili</strong>
                <span>Har bir sinovdan so‘ng qayta tushuntirish va mustahkamlash mashqlarini oling.</span>
              </li>
              <li>
                <strong>Shaxsiy qaydlar va sur’at rejasi</strong>
                <span>6 yoki 12 haftalik jadval bo‘yicha o‘qish rejangizni boshqaring.</span>
              </li>
            </ul>
          </div>

          <section class="panel auth-card">
            <span class="learning-label">Shaxsiy kabinet</span>
            <h1>${heading}</h1>
            <p class="muted">${description}</p>
            ${studentControls}
            ${isSignup || isReset ? `<p class="auth-switch"><a href="/auth" data-route="/auth">Kirish sahifasiga qaytish</a></p>` : ''}
            <a class="auth-back-link" href="/" data-route="/">← Bosh sahifaga qaytish</a>
          </section>
        </div>
      </main>`;

    addPasswordToggles(container);
    if (import.meta.env.DEV) {
      const originHint = document.createElement('p');
      originHint.className = 'muted auth-google-origin-hint';
      originHint.textContent = `${window.location.origin} — Google Cloud’da shu manzil ruxsat etilgan bo‘lishi kerak.`;
      container.querySelector('[data-google-status]')?.after(originHint);
    }
    const loginForm = container.querySelector('#accountLoginForm');
    if (loginForm) {
      loginForm.onsubmit = async event => {
        event.preventDefault();
        const form = event.currentTarget, button = form.querySelector('button[type=submit]'), values = new FormData(form);
        button.disabled = true;
        errorMessage('');
        try {
          success(await loginAccount(values.get('login'), values.get('password')));
        } catch (error) {
          if (!destroyed) {
            errorMessage(error.message);
            button.disabled = false;
          }
        }
      };
    }

    (async () => {
      const version = ++revision;
      try {
        const config = await googleConfig();
        if (destroyed || version !== revision) return;
        const status = container.querySelector('[data-google-status]');
        if (!config.enabled) {
          status.textContent = 'Google orqali tasdiqlash sozlanmagan. Kirish login va parol bilan ishlaydi.';
          return;
        }
        const google = await loadGoogle();
        if (destroyed || version !== revision) return;
        google.accounts.id.initialize({
          client_id: config.clientId,
          nonce: config.nonce,
          auto_select: false,
          callback: async response => {
            if (destroyed || version !== revision) return;
            const button = container.querySelector('[data-google-button]');
            button?.setAttribute('aria-busy', 'true');
            try {
              const result = await googleSignIn(response.credential, config.nonce, response.state, isSignup ? 'signup' : isReset ? 'reset' : 'login');
              if (result.passwordSetupRequired) navigateTo('/auth?mode=set-password');
              else if (result.passwordResetRequired) navigateTo('/auth?mode=reset-password');
              else if (result.passwordResetUnavailable) errorMessage('Bu Google akkauntiga bog‘langan hisob topilmadi.');
              else if (result.profile) success(result.profile);
            } catch (error) {
              if (!destroyed) {
                errorMessage(error.message);
                status.textContent = 'Google orqali tasdiqlash amalga oshmadi.';
              }
            } finally {
              button?.removeAttribute('aria-busy');
            }
          }
        });
        google.accounts.id.renderButton(container.querySelector('[data-google-button]'), {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: isSignup ? 'signup_with' : 'signin_with',
          width: 300,
          state: config.state
        });
        status.textContent = isSignup
          ? 'Google hisobingizni tanlang.'
          : isReset
            ? 'Parolni tiklash uchun Google hisobingizni tanlang.'
            : 'Google tugmasi login va parolga qo‘shimcha tezkor kirish uchun.';
      } catch (error) {
        if (!destroyed && version === revision) {
          const status = container.querySelector('[data-google-status]');
          if (status) status.textContent = error.message;
        }
      }
    })();
  }

  container.innerHTML = '<main class="auth-page auth-shell-single"><p role="status">Hisob tekshirilmoqda…</p></main>';
  loadTeacherSession().catch(() => currentUser()).then(profile => {
    if (!destroyed) draw(profile);
  });
  return {
    destroy() {
      destroyed = true;
      revision++;
    }
  };
}
