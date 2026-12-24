import { apiLanguage } from './language';

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

const API_URL = import.meta.env.VITE_API_URL || 'https://www.vanmaram.com/api';

if (/Android|iPhone/.test(navigator.userAgent)) {
  document.documentElement.classList.add('phone');
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('search-form') as HTMLFormElement;
  const input = document.getElementById('search-input') as HTMLInputElement;
  const result = document.getElementById('result') as HTMLElement;

  // Counts the searches, so a slow answer cannot replace a newer one
  let latest = 0;

  function createElement<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    className: string,
    text = '',
    lang = ''
  ): HTMLElementTagNameMap[K] {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (lang) element.lang = lang;
    element.textContent = text;
    return element;
  }

  function show(element: HTMLElement) {
    result.replaceChildren(element);
    result.scrollTop = 0;
  }

  function showMessage(text: string) {
    show(createElement('p', 'message', text));
  }

  function showMeanings(word: string, meanings: string[], sourceUrl?: string) {
    const isEnglish = apiLanguage(word) === 'english';
    const card = createElement('section', 'card');
    const list = createElement('ul', 'meanings');

    list.lang = isEnglish ? 'ml' : 'en';
    list.append(...meanings.map((meaning) => createElement('li', '', meaning)));
    card.append(
      createElement('h2', 'word', word, isEnglish ? 'en' : 'ml'),
      createElement(
        'p',
        'direction',
        `Meaning in ${isEnglish ? 'Malayalam' : 'English'}`
      ),
      list
    );

    if (sourceUrl) {
      const link = createElement('a', 'more', 'കൂടുതൽ »', 'ml');
      link.href = sourceUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = 'See this word on www.vanmaram.com';
      card.append(link);
    }

    show(card);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const query = input.value.trim();
    const search = ++latest;

    if (!query) {
      showMessage('Please enter a search term.');
      return;
    }

    showMessage('Searching…');

    try {
      const response = await fetch(
        `${API_URL}/meaning/${apiLanguage(query)}/${encodeURIComponent(query)}`
      );

      if (!response.ok && response.status !== 404) {
        throw new Error(`The server answered ${response.status}`);
      }

      const data = response.ok ? await response.json() : null;
      if (search !== latest) return;

      if (data) {
        showMeanings(query, data.meaning, data.source);
      } else {
        showMessage('No meaning found for this word.');
      }
    } catch {
      if (search === latest) {
        showMessage('Something went wrong. Please try again.');
      }
    }
  });
});
