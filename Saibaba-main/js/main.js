// Mobile Nav Toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Smooth Scroll for on-page anchors
const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Back to top button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  const toggleBtn = () => {
    if (window.scrollY > 600) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  };
  window.addEventListener('scroll', toggleBtn);
  toggleBtn();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// YouTube Embed Logic
(function(){
  const params = new URLSearchParams(location.search);
  const vid = params.get('v');
  const frame = document.getElementById('liveFrame');
  const errorBox = document.getElementById('liveError');
  const ytLiveLink = document.getElementById('ytLiveLink');
  if (!frame) return;

  const ORIGIN = location.origin || window.location.origin || '';
  const HOST = 'https://www.youtube-nocookie.com';

  function withParams(base, extra) {
    const url = new URL(base);
    const defaults = {
      autoplay: '1',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      enablejsapi: '1',
      origin: ORIGIN
    };
    const all = Object.assign({}, defaults, extra || {});
    Object.entries(all).forEach(([k,v]) => url.searchParams.set(k, v));
    return url.toString();
  }

  function showError(linkHref) {
    if (!errorBox) return;
    errorBox.hidden = false;
    if (ytLiveLink && linkHref) ytLiveLink.href = linkHref;
  }

  const CHANNEL_ID = 'UCNGE1mV2DBLjbryJSU1c0NA';
  const FALLBACK_VIDEO_ID = 'sUpyNDIHU9w';
  const channelLiveBase = `${HOST}/embed/live_stream?channel=${CHANNEL_ID}`;
  frame.src = withParams(channelLiveBase);

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);

  let player = null;
  let switched = false;
  let playStarted = false;

  function useFallback() {
    if (switched) return;
    switched = true;
    const directVideoBase = `${HOST}/embed/${FALLBACK_VIDEO_ID}`;
    frame.src = withParams(directVideoBase);
  }

  window.onYouTubeIframeAPIReady = function() {
    try {
      player = new YT.Player('liveFrame', {
        events: {
          onStateChange: function(e){
            if (e.data === 1 || e.data === 3) playStarted = true;
          },
          onError: useFallback
        }
      });
    } catch (err) {
      useFallback();
    }
  };

  setTimeout(() => {
    if (!playStarted) {
      useFallback();
      setTimeout(() => {
        if (!playStarted) showError(`https://www.youtube.com/@Saibabadarshanliveshirdi/live`);
      }, 4000);
    }
  }, 8000);

  
// 🌟 Scroll Animation: Fade sections on view
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

fadeEls.forEach(el => fadeObserver.observe(el));


// 🌟 Animate floating icons on load
window.addEventListener("load", () => {
  const icons = document.querySelectorAll(".floating-icons .icon");
  icons.forEach((icon, i) => {
    icon.style.transform = "translateY(30px)";
    icon.style.opacity = "0";
    setTimeout(() => {
      icon.style.transition = "all 0.6s ease";
      icon.style.transform = "translateY(0)";
      icon.style.opacity = "1";
    }, i * 150);
  });
});
<script>
document.getElementById("prasadForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const name = document.getElementById("name").value.trim();
  const prayer = document.getElementById("prayer").value.trim();

  if (name && prayer) {
    // 🌸 Create floating flower animation
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.innerText = "🌺";
    document.querySelector(".digital-prasad").appendChild(flower);
    setTimeout(() => flower.remove(), 2000);

    // Show thank-you message
    document.getElementById("thankYou").classList.remove("hidden");
    document.getElementById("prasadForm").reset();

    // Optional: Save to Google Sheets or Firebase (next step)
  }
});
</script>

})();
