(() => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Toast helper
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // Copy clone command buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast('Copy failed — please copy manually');
      }
    });
  });

  // Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Interactive Terminal
  const terminalForm = document.getElementById('terminalForm');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');

  const commands = {
    help: () =>
      [
        'Available commands:',
        '  whoami    - Display developer profile',
        '  projects  - List featured GitHub repositories',
        '  stack     - Show languages and environments',
        '  github    - Open github.com/trmxvibs',
        '  uname     - Print system info',
        '  clear     - Clear terminal output',
      ].join('\n'),
    whoami: () =>
      'Lokesh Kumar (@trmxvibs) — Security Researcher, CLI Automation Architect & Linux/Termux Developer.',
    projects: () =>
      [
        'Featured Repositories:',
        '  • Tool-X               — Centralized CLI installer for 1000+ security/OSINT tools',
        '  • NetSentry-Framework  — Automated recon & vulnerability assessment framework',
        '  • pkgwrap              — Universal Python wrapper (apt, pacman, dnf, brew, winget)',
        '  • EnvSanityCheck       — Pre-boot .env validation utility',
        '  • wifi-audit-tool      — Wireless auditing utility',
        '  • scaling-engine       — Instagram OSINT & profile analysis tool',
        '  • termux-commands      — A–Z Termux & Linux command reference',
        '  • day-trader-skill-india — Claude Code skills for NSE India research',
      ].join('\n'),
    stack: () =>
      'Languages: Python, Bash/Zsh, HTML/CSS/JS | Targets: Linux, Termux | Focus: CLI, OSINT, DevOps',
    uname: () => 'Linux trmxvibs-host 6.x-termux #1 SMP PREEMPT x86_64/aarch64 GNU/Linux',
    github: () => {
      window.open('https://github.com/trmxvibs', '_blank', 'noopener,noreferrer');
      return 'Opening https://github.com/trmxvibs in a new tab...';
    },
  };

  function appendLine(text, type = 'info') {
    if (!terminalOutput) return;
    const div = document.createElement('div');
    div.className = `term-line ${type}`;
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  if (terminalForm && terminalInput && terminalOutput) {
    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = terminalInput.value.trim();
      if (!raw) return;

      appendLine(`guest@trmxvibs:~$ ${raw}`, 'cmd');
      const cmd = raw.toLowerCase();

      if (cmd === 'clear') {
        terminalOutput.innerHTML = '';
      } else if (Object.prototype.hasOwnProperty.call(commands, cmd)) {
        appendLine(commands[cmd](), 'success');
      } else {
        appendLine(`Command not found: ${raw}. Type "help" for available commands.`, 'error');
      }

      terminalInput.value = '';
    });
  }

  // Live GitHub stats (graceful fallback if offline/rate-limited)
  async function loadGitHubStats() {
    const reposEl = document.getElementById('metricRepos');
    const followersEl = document.getElementById('metricFollowers');
    if (!reposEl || !followersEl) return;

    try {
      const res = await fetch('https://api.github.com/users/trmxvibs');
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.public_repos === 'number') {
        reposEl.textContent = String(data.public_repos);
      }
      if (typeof data.followers === 'number') {
        followersEl.textContent = String(data.followers);
      }
    } catch {
      // Keep default fallback values silently
    }
  }

  loadGitHubStats();
})();
