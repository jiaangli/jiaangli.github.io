/**
 * Content Renderer Module
 * Handles rendering data to the DOM with icons, badges, filters, and lightbox preview
 */

class ContentRenderer {
  constructor() {
    this.loader = new DataLoader();
    this.publications = [];
    this.authorsRegistry = {};
  }

  /**
   * Inline SVG icons for social links & publication action buttons
   */
  getSocialIcon(name) {
    const key = name.toLowerCase();
    if (key.includes('email') || key.includes('mail')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
    }
    if (key.includes('twitter') || key === 'x') {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
    }
    if (key.includes('bluesky')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/></svg>';
    }
    if (key.includes('scholar')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
    }
    if (key.includes('github')) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  }

  getActionIcon(name) {
    const key = name.toLowerCase();
    if (key.includes('paper') || key.includes('arxiv') || key.includes('pdf')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
    }
    if (key.includes('code')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
    }
    if (key.includes('project')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
    }
    if (key.includes('data')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
  }

  /**
   * Render the profile section
   */
  async renderProfile() {
    try {
      const profile = await this.loader.loadProfile();

      const nameElement = document.querySelector('.profile-name');
      if (nameElement) {
        nameElement.textContent = profile.name;
      }

      const subtitleElement = document.getElementById('profile-subtitle');
      if (subtitleElement) {
        subtitleElement.textContent = profile.subtitle || '';
        subtitleElement.style.display = profile.subtitle ? '' : 'none';
      }

      const interestsContainer = document.getElementById('profile-interests');
      if (interestsContainer) {
        if (Array.isArray(profile.interests) && profile.interests.length > 0) {
          interestsContainer.innerHTML = profile.interests
            .map(topic => `<span class="interest-tag">${topic}</span>`)
            .join('<span class="interest-sep" aria-hidden="true">·</span>');
        } else {
          interestsContainer.style.display = 'none';
        }
      }

      const bioContainer = document.getElementById('bio-content');
      if (bioContainer) {
        bioContainer.innerHTML = profile.bio.map(paragraph => `<p>${paragraph}</p>`).join('');
      }

      const linksContainer = document.getElementById('profile-links');
      if (linksContainer) {
        linksContainer.innerHTML = profile.links
          .map(link => {
            const isExternal = !link.url.startsWith('mailto:');
            const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `<a class="social-pill" href="${link.url}"${targetAttr}>${this.getSocialIcon(link.name)}<span>${link.name}</span></a>`;
          })
          .join('\n');
      }

      const profileImg = document.getElementById('profile-image');
      if (profileImg) {
        profileImg.src = profile.profileImage;
        profileImg.alt = `${profile.name} profile photo`;
      }
    } catch (error) {
      console.error('Error rendering profile:', error);
    }
  }

  /**
   * Render the news section
   */
  async renderNews() {
    try {
      const newsItems = await this.loader.loadNews();
      const newsContainer = document.getElementById('news-list');

      if (newsContainer) {
        newsContainer.innerHTML = newsItems
          .map(item => `<li><span class="news-date">${item.date}</span><span class="news-text">${item.content}</span></li>`)
          .join('\n');
      }
    } catch (error) {
      console.error('Error rendering news:', error);
    }
  }

  /**
   * Format venue badges and optional note cleanly
   */
  renderVenueBadges(pub) {
    const rawVenue = (pub.venue || '').trim();
    const rawNote = (pub.venue_note || '').trim();
    const isPreprint = /^arxiv/i.test(rawVenue);

    let hasOral = false;
    const stripOral = (text) => {
      if (/\boral\b/i.test(text)) {
        hasOral = true;
      }
      return text
        .replace(/\s*\(\s*oral\s*\)/gi, '')
        .replace(/\s*\boral\b/gi, '')
        .trim();
    };

    const cleanVenue = stripOral(rawVenue);
    const cleanNote = stripOral(rawNote);

    const parts = [];
    if (cleanVenue) {
      parts.push(`<span class="venue-badge${isPreprint ? ' is-preprint' : ''}">${cleanVenue}</span>`);
    }
    if (cleanNote) {
      // If note starts with '(' show as muted italic text; otherwise show as secondary badge
      if (cleanNote.startsWith('(')) {
        parts.push(`<span class="venue-note-text">${cleanNote}</span>`);
      } else {
        parts.push(`<span class="venue-badge">${cleanNote}</span>`);
      }
    }
    if (hasOral) {
      parts.push('<span class="oral-badge">Oral</span>');
    }

    return parts.join('\n');
  }

  /**
   * Render a single publication entry
   */
  renderPublication(pub, authorsRegistry) {
    const authorsHTML = pub.authors.map(nameStr => {
      const equal = nameStr.endsWith('*');
      const name = equal ? nameStr.slice(0, -1) : nameStr;
      const info = authorsRegistry[name] || {};
      const displayName = info.highlight ? `<strong>${name}</strong>` : name;
      const linked = info.url
        ? `<a href="${info.url}" target="_blank" rel="noopener noreferrer">${displayName}</a>`
        : displayName;
      return linked + (equal ? '*' : '');
    }).join(', ');

    // Build action buttons: Paper first, then valid extra links
    const actionLinks = [];
    if (pub.paper_url) {
      actionLinks.push({ name: 'Paper', url: pub.paper_url, primary: true });
    }
    if (Array.isArray(pub.links)) {
      for (const link of pub.links) {
        if (link.url) {
          const label = link.name
            .split(' ')
            .map(w => (w === '&' ? '&' : w.charAt(0).toUpperCase() + w.slice(1)))
            .join(' ');
          actionLinks.push({ name: label, url: link.url, primary: false });
        }
      }
    }

    const linksHTML = actionLinks
      .map(link => `<a class="pub-link-btn${link.primary ? ' is-primary' : ''}" href="${link.url}" target="_blank" rel="noopener noreferrer">${this.getActionIcon(link.name)}<span>${link.name}</span></a>`)
      .join('\n');

    const safeTitle = pub.title.replace(/"/g, '&quot;');

    return `
      <article class="pub-entry">
        <div class="pub-img" data-lightbox-src="${pub.image}" data-lightbox-caption="${safeTitle}" title="Click to enlarge figure">
          <img src="${pub.image}" alt="${safeTitle}" loading="lazy">
        </div>
        <div class="pub-content">
          <div class="pub-meta-top">
            ${this.renderVenueBadges(pub)}
          </div>
          <a class="pub-title" href="${pub.paper_url}" target="_blank" rel="noopener noreferrer">${pub.title}</a>
          <div class="pub-authors">${authorsHTML}</div>
          <div class="pub-links">${linksHTML}</div>
        </div>
      </article>
    `;
  }

  /**
   * Render visible publications into DOM
   */
  renderPublicationsList() {
    const pubContainer = document.getElementById('publications-list');
    if (!pubContainer) return;

    const visible = this.publications.filter(pub => !pub.hidden);

    pubContainer.innerHTML = visible
      .map(pub => this.renderPublication(pub, this.authorsRegistry))
      .join('\n');

    this.bindLightboxTriggers();
  }

  /**
   * Bind lightbox open/close handlers
   */
  bindLightboxTriggers() {
    const lightbox = document.getElementById('img-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    const close = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('.pub-img[data-lightbox-src]').forEach(el => {
      el.addEventListener('click', () => {
        lightboxImg.src = el.getAttribute('data-lightbox-src');
        const cap = el.getAttribute('data-lightbox-caption') || '';
        lightboxImg.alt = cap;
        lightboxCaption.textContent = cap;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    if (!this._lightboxBound) {
      this._lightboxBound = true;
      if (closeBtn) closeBtn.addEventListener('click', close);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) close();
      });
    }
  }

  /**
   * Load and render all publications
   */
  async renderPublications() {
    try {
      const [publications, authorsRegistry] = await Promise.all([
        this.loader.loadPublications(),
        this.loader.loadAuthors()
      ]);
      this.publications = publications;
      this.authorsRegistry = authorsRegistry;
      this.renderPublicationsList();
    } catch (error) {
      console.error('Error rendering publications:', error);
    }
  }

  /**
   * Initialize and render all content
   */
  async renderAll() {
    await Promise.all([
      this.renderProfile(),
      this.renderNews(),
      this.renderPublications()
    ]);
  }
}

// Export for use in HTML
window.ContentRenderer = ContentRenderer;
