/* =========================================================
   DREAMS OF DESTINATION — INTERACTIVE DATA & ANIMATIONS
   ========================================================= */

const WHATSAPP_NUMBER = '919284759139';
const EMAIL_ADDRESS = 'dreamsofdestination3@gmail.com';

const PACKAGES = [
  // -------- DOMESTIC PACKAGES (10) --------
  {
    id: 'manali',
    title: 'Manali Holiday Package',
    category: 'domestic',
    duration: 'Flexible / Custom',
    price: '₹6,999 / person',
    tagline: 'Explore the Himalayas stress free with our all-in-one Manali holiday packages.',
    description:
      'Experience snow-capped peaks, Solang Valley adventures, pine forests, and cozy stays in Manali with our budget-friendly all-inclusive holiday package.',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
    highlights: ['Accommodation', 'Breakfast & Dinner', 'Transportation', 'Sightseeing'],
    inclusions: [
      'Comfortable Hotel / Resort Accommodation',
      'Daily Breakfast & Dinner',
      'Private / Group Transportation',
      'Complete Local Manali & Valley Sightseeing',
      '24×7 On-Trip Travel Assistance'
    ]
  },
  {
    id: 'kashmir',
    title: 'Kashmir Paradise Tour',
    category: 'domestic',
    duration: '4 Nights / 5 Days',
    price: 'Best Price on Request',
    tagline: "Heaven on Earth exists, it's called Kashmir — Srinagar, Gulmarg & Pahalgam.",
    description:
      'Discover snow-blanketed meadows, pine valleys, and serene Dal Lake waters on a curated Srinagar–Gulmarg–Pahalgam–Srinagar itinerary.',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',
    highlights: ['3N Srinagar + 1N Pahalgam', 'Dal Lake Shikara', '3-Star Resorts', 'Flights & Transfers'],
    inclusions: [
      'Pickup & Drop from Srinagar Airport to Hotel',
      '3 Nights Stay in Srinagar & 1 Night Stay in Pahalgam (3-Star Resorts)',
      'Destinations Covered: Srinagar – Gulmarg – Pahalgam – Srinagar',
      'Daily Breakfast & Dinner',
      'Complimentary Shikara Ride on Dal Lake (Once During Stay)',
      'Sightseeing & Flights/Transfers Assistance',
      'All Applicable Taxes Included'
    ]
  },
  {
    id: 'kerala',
    title: 'Kerala Backwaters & Hills',
    category: 'domestic',
    duration: '4 Nights / 5 Days',
    price: '₹15,000 / person',
    tagline: 'Plan your perfect Kerala getaway with affordable holiday deals and local support.',
    description:
      'Glide through lush Alleppey backwaters on traditional houseboats, breathe in Munnar tea plantations, and enjoy effortless local sightseeing.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
    highlights: ['4 Nights / 5 Days', 'Hotel Stay', 'Sightseeing Cab', 'Transport'],
    inclusions: [
      '4 Nights / 5 Days Handpicked Hotel & Resort Stay',
      'Dedicated Private Cab & Transfers',
      'Curated Local Sightseeing & Backwater Experiences',
      'Smooth Booking & Local Adventure Support'
    ]
  },
  {
    id: 'shimla-kullu-manali',
    title: 'Shimla, Kullu & Manali',
    category: 'domestic',
    duration: 'Himachal Combo',
    price: 'Best Price on Request',
    tagline: 'Cool breeze, green hills, and cozy cafés — experience the charm of Himachal!',
    description:
      'Combine the Queen of Hills (Shimla) with scenic Kullu Valley and adventurous Manali in one unforgettable Himachal Pradesh road trip.',
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80',
    highlights: ['Shimla & Mall Road', 'Kullu & Manali', 'Hotels & Meals', 'Flights / Visa / Insurance'],
    inclusions: [
      'Shimla, Kullu & Manali Complete Circuit',
      'Cozy Hill-View Hotel Stays',
      'Daily Breakfast & Dinner Options',
      'Private Cab Sightseeing & Intercity Transfers',
      'Optional Flight & Travel Insurance Add-ons'
    ]
  },
  {
    id: 'goa',
    title: 'Goa Beach Escape',
    category: 'domestic',
    duration: '3N / 4D Custom',
    price: 'Best Price on Request',
    tagline: 'Walk along golden beaches, dance under the stars, and discover hidden spots.',
    description:
      'Soak up the sun across North and South Goa beaches, vibrant nightlife, Portuguese heritage churches, and relaxed coastal resorts.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Hotel Stay', 'Sightseeing', 'Local Transport', '24×7 Support'],
    inclusions: [
      'Comfortable Beachside / Pool Resort Hotel Stay',
      'North & South Goa Sightseeing',
      'Local Transport & Airport/Station Transfers',
      '24×7 On-Ground Support'
    ]
  },
  {
    id: 'meghalaya',
    title: 'Mystical Meghalaya',
    category: 'domestic',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Discover breathtaking waterfalls, crystal rivers, and effortless journeys.',
    description:
      'Explore the Abode of Clouds — Dawki crystal-clear boating, Cherrapunji waterfalls, cherry blossom trails, and rich Khasi culture.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Accommodation', 'Hotels', 'Breakfast & Dinner', 'Transport & Sightseeing'],
    inclusions: [
      'Quality Hotels & Boutique Accommodation',
      'Daily Breakfast & Dinner',
      'Dedicated Transport & Waterfall/Valley Sightseeing',
      'Curated Local Experiences'
    ]
  },
  {
    id: 'uttarakhand',
    title: 'Uttarakhand Spiritual & Scenic',
    category: 'domestic',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Spiritual journeys and scenic Himalayan views across temples & river towns.',
    description:
      'Witness the serene Ganga Aarti in Haridwar & Rishikesh, sacred Himalayan shrines, and peaceful hill escapes with luxury resort comfort.',
    image: 'https://images.unsplash.com/photo-1626015365107-232248ce0a5d?auto=format&fit=crop&w=900&q=80',
    highlights: ['4–5 Star Resorts', 'Flights & Transfers', 'Breakfast & Dinner', 'Spiritual Sightseeing'],
    inclusions: [
      'Flights & Seamless Ground Transfers',
      '4–5 Star Luxury Resort Stays',
      'Daily Breakfast & Dinner',
      'Guided Spiritual & Scenic Sightseeing'
    ]
  },
  {
    id: 'rajasthan',
    title: 'Royal Rajasthan Tour',
    category: 'domestic',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Majestic forts, golden Thar desert dunes, and vibrant royal heritage.',
    description:
      'Experience Jaipur, Udaipur, Jodhpur, and Jaisalmer with heritage stays, camel safaris, folk performances, and curated palace tours.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80',
    highlights: ['Heritage Hotels', 'Sightseeing', 'Meals', 'Private Transport'],
    inclusions: [
      'Verified Hotels & Heritage Stays',
      'Daily Meals (Breakfast & Dinner)',
      'Private AC Vehicle for Sightseeing & Transfers',
      'Desert Camp & Cultural Show Options'
    ]
  },
  {
    id: 'leh-ladakh',
    title: 'Leh Ladakh Adventure',
    category: 'domestic',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'High mountain passes, Pangong Lake blues, and unforgettable road journeys.',
    description:
      'Conquer Khardung La, Nubra Valley sand dunes, and turquoise Pangong Tso with dependable local ground experts and acclimatized itineraries.',
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Hotels & Camps', 'Local Experts', 'Sightseeing', 'Permits & Transport'],
    inclusions: [
      'Hotels in Leh & Luxury Camps at Nubra/Pangong',
      'Daily Breakfast & Dinner',
      'Experienced Ladakh Drivers & SUV Transfers',
      'Inner Line Permit Assistance'
    ]
  },
  {
    id: 'north-east',
    title: 'North East Explorer',
    category: 'domestic',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Untouched Himalayan monasteries, tea valleys, and misty mountain landscapes.',
    description:
      'Journey through Gangtok, Darjeeling, Kaziranga, and Tawang with carefully paced itineraries, verified hotels, and seamless transfers.',
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=900&q=80',
    highlights: ['Hotels & Meals', 'Sightseeing', 'Local Transport', 'Affordable Pricing'],
    inclusions: [
      'Handpicked Hotels & Mountain Stays',
      'Daily Breakfast & Dinner',
      'Private Transfers & Guided Sightseeing',
      '24×7 Support Throughout the Trip'
    ]
  },

  // -------- INTERNATIONAL PACKAGES (6) --------
  {
    id: 'thailand',
    title: 'Thailand Tour Package',
    category: 'international',
    duration: '5 Days / 4 Nights',
    price: '₹22,000 / person',
    tagline: 'Turquoise islands, ornate temples, floating markets, and vibrant nightlife.',
    description:
      'Enjoy a 5 Days / 4 Nights tropical escape across Thailand featuring turquoise lagoons, cultural temples, beach piers, and hassle-free transfers.',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80',
    highlights: ['5 Days / 4 Nights', 'Island Tours', 'Hotel & Breakfast', 'Airport Transfers'],
    inclusions: [
      '4 Nights Quality Hotel Stay',
      'Daily Breakfast',
      'Airport Pickup & Drop Transfers',
      'Island Hopping & City Temple Sightseeing',
      'Visa & Flight Booking Assistance'
    ]
  },
  {
    id: 'dubai',
    title: 'Dubai Luxury & Thrill',
    category: 'international',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Iconic skyline, desert safari adventures, Marina cruises, and world-class shopping.',
    description:
      'From Burj Khalifa and Dubai Frame to golden desert dune bashing and Dhow Marina cruises — complete with UAE visa and hotel arrangements.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    highlights: ['Hotels & Meals', 'Desert Safari', 'Visa Support', 'Flights & Transfers'],
    inclusions: [
      'Comfortable Hotel Stay with Daily Breakfast',
      'Dubai City Tour & Desert Safari with BBQ Dinner',
      'Dhow Cruise & Airport Transfers',
      'UAE Visa & Flight Assistance'
    ]
  },
  {
    id: 'bali',
    title: 'Bali Island Retreat',
    category: 'international',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Lush Ubud rice terraces, ocean cliffs, private pool villas, and island temples.',
    description:
      'Unwind in tropical paradise with curated Ubud waterfalls, Nusa Penida day trips, sunset beach clubs, and affordable couple/group packages.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    highlights: ['Resort / Villa Stay', 'Island Sightseeing', 'Airport Transfers', 'Affordable Deals'],
    inclusions: [
      'Handpicked Bali Resorts & Private Pool Villa Options',
      'Daily Breakfast & Local Sightseeing',
      'Private Airport & Tour Transfers',
      '24×7 International Trip Assistance'
    ]
  },
  {
    id: 'singapore',
    title: 'Singapore City Wonders',
    category: 'international',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Gardens by the Bay, Sentosa Island thrills, and futuristic skyline nights.',
    description:
      'Perfect for families and couples — experience Universal Studios, Sentosa cable cars, Night Safari, and Marina Bay with end-to-end visa support.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80',
    highlights: ['Hotel Stay', 'Sentosa & City Tour', 'Visa Assistance', 'Airport Transfers'],
    inclusions: [
      'Central Hotel Accommodation with Breakfast',
      'Singapore City Tour & Sentosa Island Experiences',
      'Return Airport Transfers',
      'Singapore Visa & Flight Assistance'
    ]
  },
  {
    id: 'vietnam',
    title: 'Vietnam Scenic Voyage',
    category: 'international',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Ha Long Bay cruises, Golden Bridge Ba Na Hills, and charming lantern towns.',
    description:
      'Explore Hanoi, Ha Long Bay, Da Nang, and Phu Quoc with affordable international holiday packages, local guides, and smooth flight/visa handling.',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
    highlights: ['Ha Long Bay', 'Hotels & Meals', 'Sightseeing', 'Visa & Flights'],
    inclusions: [
      'Verified Hotels & Cruise Options',
      'Daily Breakfast & Guided Sightseeing',
      'Airport & Intercity Transfers',
      'Vietnam E-Visa & Flight Booking Support'
    ]
  },
  {
    id: 'nepal',
    title: 'Nepal Himalayan Escape',
    category: 'international',
    duration: 'Custom Itinerary',
    price: 'Best Price on Request',
    tagline: 'Kathmandu heritage, serene Pokhara lakes, and grand Annapurna vistas.',
    description:
      'An easy, budget-friendly international getaway featuring Pashupatinath Temple, Phewa Lake boating, Sarangkot sunrise, and cozy mountain hotels.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
    highlights: ['Kathmandu & Pokhara', 'Hotels & Meals', 'Sightseeing', 'Smooth Transfers'],
    inclusions: [
      'Comfortable Hotel Stays in Kathmandu & Pokhara',
      'Daily Breakfast & Dinner Options',
      'Private Vehicle for Sightseeing & Transfers',
      'Complete Ground Support'
    ]
  }
];

/* =========================================================
   DOM ELEMENTS
   ========================================================= */
const packagesGrid = document.getElementById('packagesGrid');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const packageSearch = document.getElementById('packageSearch');
const categorySelect = document.getElementById('categorySelect');
const quickSearchBtn = document.getElementById('quickSearchBtn');
const resetFilterBtn = document.getElementById('resetFilterBtn');

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

const modal = document.getElementById('packageModal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalPrice = document.getElementById('modalPrice');
const modalDuration = document.getElementById('modalDuration');
const modalDesc = document.getElementById('modalDesc');
const modalInclusions = document.getElementById('modalInclusions');
const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');

const bookingForm = document.getElementById('bookingForm');
const emailInquiryBtn = document.getElementById('emailInquiryBtn');

let activeCategory = 'all';
let searchQuery = '';

/* =========================================================
   RENDER PACKAGES
   ========================================================= */
function buildWhatsAppLink(pkgTitle, price) {
  const msg = `Hi Dreams of Destination! I am interested in the *${pkgTitle}* (${price}). Please share the full itinerary and best offer.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function renderPackages() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = PACKAGES.filter((pkg) => {
    const matchesCat = activeCategory === 'all' || pkg.category === activeCategory;
    const matchesSearch =
      !query ||
      pkg.title.toLowerCase().includes(query) ||
      pkg.tagline.toLowerCase().includes(query) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(query));
    return matchesCat && matchesSearch;
  });

  packagesGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((pkg, idx) => {
    const card = document.createElement('article');
    card.className = 'pkg-card glass-card reveal';
    card.style.setProperty('--delay', `${(idx % 6) * 0.05}s`);

    const badgeClass = pkg.category === 'domestic' ? 'badge-domestic' : 'badge-international';
    const catLabel = pkg.category === 'domestic' ? 'Domestic' : 'International';

    card.innerHTML = `
      <div class="pkg-media">
        <img src="${pkg.image}" alt="${pkg.title}" loading="lazy" onerror="this.style.opacity='0'" />
        <div class="pkg-badges">
          <span class="badge-type ${badgeClass}">${catLabel}</span>
          <span class="badge-duration">${pkg.duration}</span>
        </div>
      </div>
      <div class="pkg-body">
        <div class="pkg-title-row">
          <h3>${pkg.title}</h3>
        </div>
        <p class="pkg-tagline">${pkg.tagline}</p>
        <div class="pkg-tags">
          ${pkg.highlights.map((item) => `<span class="pkg-tag">${item}</span>`).join('')}
        </div>
        <div class="pkg-footer">
          <div class="pkg-price">
            <span>Starting At</span>
            <strong>${pkg.price}</strong>
          </div>
          <div class="pkg-actions">
            <button type="button" class="btn btn-glass btn-sm" data-open-modal="${pkg.id}">Details</button>
            <a href="${buildWhatsAppLink(pkg.title, pkg.price)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Book</a>
          </div>
        </div>
      </div>
    `;

    packagesGrid.appendChild(card);
  });

  observeReveals();
}

/* =========================================================
   FILTER & SEARCH EVENTS
   ========================================================= */
function setCategory(cat) {
  activeCategory = cat;
  categorySelect.value = cat;
  filterBtns.forEach((btn) => {
    const isActive = btn.dataset.filter === cat;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  renderPackages();
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => setCategory(btn.dataset.filter));
});

packageSearch.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderPackages();
});

categorySelect.addEventListener('change', (e) => {
  setCategory(e.target.value);
});

quickSearchBtn.addEventListener('click', () => {
  searchQuery = packageSearch.value;
  setCategory(categorySelect.value);
  document.getElementById('packages').scrollIntoView({ behavior: 'smooth' });
});

resetFilterBtn.addEventListener('click', () => {
  packageSearch.value = '';
  searchQuery = '';
  setCategory('all');
});

// Footer quick destination links
document.querySelectorAll('[data-quick-dest]').forEach((link) => {
  link.addEventListener('click', () => {
    const dest = link.dataset.quickDest;
    packageSearch.value = dest;
    searchQuery = dest;
    setCategory('all');
  });
});

/* =========================================================
   MODAL LOGIC
   ========================================================= */
function openPackageModal(pkgId) {
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;

  modalImg.src = pkg.image;
  modalImg.alt = pkg.title;
  modalCategory.textContent = pkg.category === 'domestic' ? 'Domestic Tour' : 'International Tour';
  modalCategory.className = `modal-badge badge-type ${
    pkg.category === 'domestic' ? 'badge-domestic' : 'badge-international'
  }`;
  modalTitle.textContent = pkg.title;
  modalSubtitle.textContent = pkg.tagline;
  modalPrice.textContent = pkg.price;
  modalDuration.textContent = pkg.duration;
  modalDesc.textContent = pkg.description;
  modalInclusions.innerHTML = pkg.inclusions.map((inc) => `<li>${inc}</li>`).join('');
  modalWhatsappBtn.href = buildWhatsAppLink(pkg.title, pkg.price);

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePackageModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

packagesGrid.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-modal]');
  if (trigger) openPackageModal(trigger.dataset.openModal);
});

modalClose.addEventListener('click', closePackageModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closePackageModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closePackageModal();
});

/* =========================================================
   BOOKING FORM (WHATSAPP & EMAIL)
   ========================================================= */
function getInquiryMessage() {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const dest = document.getElementById('custDest').value;
  const travelers = document.getElementById('custTravelers').value;
  const date = document.getElementById('custDate').value || 'Flexible';
  const notes = document.getElementById('custNotes').value.trim() || 'None';

  return (
    `Hello Dreams of Destination!\n` +
    `I would like a tour quote:\n\n` +
    `• Name: ${name}\n` +
    `• Phone: ${phone}\n` +
    `• Destination: ${dest}\n` +
    `• Travelers: ${travelers}\n` +
    `• Preferred Date: ${date}\n` +
    `• Notes: ${notes}`
  );
}

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = getInquiryMessage();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

emailInquiryBtn.addEventListener('click', () => {
  if (!bookingForm.reportValidity()) return;
  const dest = document.getElementById('custDest').value;
  const subject = `Tour Inquiry: ${dest} — Dreams of Destination`;
  const body = getInquiryMessage();
  window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* =========================================================
   NAVBAR, SCROLL PROGRESS & BACK TO TOP
   ========================================================= */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener(
  'scroll',
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    scrollProgress.style.width = `${percent}%`;
    navbar.classList.toggle('scrolled', scrollTop > 40);
    backToTop.classList.toggle('visible', scrollTop > 420);
  },
  { passive: true }
);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   INTERSECTION OBSERVER — REVEALS & ANIMATED STAT COUNTERS
   ========================================================= */
let revealObserver;

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal:not(.in-view)').forEach((el) => revealObserver.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = `${current.toLocaleString('en-IN')}+`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = `${target.toLocaleString('en-IN')}+`;
    }
  }

  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll('.stat-number').forEach((num) => statsObserver.observe(num));

/* =========================================================
   INIT
   ========================================================= */
document.getElementById('currentYear').textContent = new Date().getFullYear();
renderPackages();
observeReveals();
