/* ============================================================
   ROVA — Party on the Move
   script.js
   ============================================================ */


/* ── Custom Cursor ──────────────────────────────────────────── */
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
});

document.querySelectorAll('button, a, input, textarea, select').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
});


/* ── Page Switching ─────────────────────────────────────────── */
function showPage(name, el) {
    // Hide all pages
    document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));

    // Show the selected page
    document.getElementById('page-' + name).classList.add('active');

    // Update nav active state
    document.querySelectorAll('.nav-links a').forEach((a) => a.classList.remove('active'));

    if (el) {
        el.classList.add('active');
    } else {
        const match = document.querySelector(`.nav-links a[data-page="${name}"]`);
        if (match) match.classList.add('active');
    }

    // Scroll to top and close mobile menu
    window.scrollTo(0, 0);
    document.getElementById('nav-links').classList.remove('open');

    // Re-init scroll reveal for the new page
    initReveal();
}


/* ── Mobile Menu Toggle ─────────────────────────────────────── */
function toggleMenu() {
    document.getElementById('nav-links').classList.toggle('open');
}


/* ── Scroll Reveal ──────────────────────────────────────────── */
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.1 }
    );

    reveals.forEach((el) => {
        el.classList.remove('visible');
        observer.observe(el);
    });
}

// Run on initial load
initReveal();


/* ── Trip Data ──────────────────────────────────────────────── */
const trips = {
    naivasha: {
        img:        'https://ecoadventuresafaris.com/wp-content/uploads/2021/09/Lake-Nakuru-National-Park1.jpg',
        tag:        '🌊 Lakeside Nite',
        title:      'NAIVASHA',
        depart:     'SAT 17 MAY 2025, 6:00 PM',
        returnDate: 'SUN 18 MAY 2025, 8:00 AM',
        duration:   '~14 hrs',
        included:   ['Van Transport', 'Sober Driver', 'Venue Entry', 'Welcome Drink', 'Return Trip'],
        desc:       'We\'re heading to the shores of Lake Naivasha for a night of lakeside vibes, live DJ sets, and fresh air. Depart from Nairobi at 6PM sharp, arrive by 8:30PM. The venue closes at 4AM and we roll back at dawn. One of our most requested destinations — spots go fast.',
        price:      'KSh 2,500',
        seats:      '8 seats left',
        status:     'open'
    },
    thika: {
        img:        'https://antonytrivet.co.ke/wp-content/uploads/2024/06/Kenyan-Travels-Documentary-Storyteller-By-Antony-Trivet-Safaris-Phjotography-9.jpg',
        tag:        '🎵 Club Night',
        title:      'THIKA',
        depart:     'SAT 31 MAY 2025, 7:00 PM',
        returnDate: 'SUN 1 JUN 2025, 6:00 AM',
        duration:   '~11 hrs',
        included:   ['Van Transport', 'Sober Driver', 'Club Entry', '2 Free Drinks', 'Return Trip'],
        desc:       'A full club night in Thika — big sound system, multiple DJs, and a crowd that knows how to party. We leave Nairobi at 7PM and you\'re back home before 6AM. And if you\'re up for it, a daytime stop at the iconic Fourteen Falls before the night kicks off.',
        price:      'KSh 2,000',
        seats:      '12 seats left',
        status:     'open'
    },
    kisumu: {
        img:        'https://i0.wp.com/smartnomadkenya.com/wp-content/uploads/2023/12/pexels-magda-ehlers-1189261-1.jpg?w=1280&ssl=1',
        tag:        '🏖️ Weekend Getaway',
        title:      'KISUMU',
        depart:     'FRI 13 JUN 2025, 4:00 PM',
        returnDate: 'SUN 15 JUN 2025, 5:00 PM',
        duration:   '2 nights',
        included:   ['Van Transport', 'Sober Driver', 'Hotel (2 nights)', '2x Venue Entry', 'Sunset Cruise', 'Return Trip'],
        desc:       'Our biggest trip yet — a full weekend on Lake Victoria. Kisumu sunsets, a lakeside cruise, two nights out, and accommodation sorted. This is a once-a-semester kind of experience. Price covers everything — transport, hotel, entries, and the cruise. Book early.',
        price:      'KSh 4,500',
        seats:      '14 seats left',
        status:     'open'
    },
    nakuru: {
        img:        'https://10bestplaces.net/wp-content/uploads/2024/03/culture-mambo.jpg',
        tag:        '🦩 Lakeside Night',
        title:      'NAKURU',
        depart:     'SAT 10 MAY 2025, 5:00 PM',
        returnDate: 'SUN 11 MAY 2025, 7:00 AM',
        duration:   '~14 hrs',
        included:   ['Van Transport', 'Sober Driver', 'Rooftop Entry', 'Welcome Drink', 'Return Trip'],
        desc:       'This one sold out in 48 hours. Nakuru rooftop bar with panoramic city views, live DJ, and incredible energy. Lake Nakuru — famous for its flamingos — is right on your doorstep. If you missed it, get on the notify list and be first when we repeat it.',
        price:      'KSh 3,000',
        seats:      'Sold Out',
        status:     'sold'
    }
};


/* ── Trip Modal ─────────────────────────────────────────────── */
function openTripModal(id) {
    const t = trips[id];
    if (!t) return;

    // Populate modal content
    document.getElementById('modal-img').src              = t.img;
    document.getElementById('modal-tag').textContent      = t.tag;
    document.getElementById('modal-title').textContent    = t.title;
    document.getElementById('modal-desc').textContent     = t.desc;
    document.getElementById('modal-price').textContent    = t.price;
    document.getElementById('modal-seats').textContent    = t.seats;

    // Dates section
    document.getElementById('modal-dates').innerHTML = `
        <div class="modal-date-block">
            <div class="modal-date-label">Departure</div>
            <div class="modal-date-val">${t.depart}</div>
        </div>
        <div class="modal-date-block">
            <div class="modal-date-label">Return</div>
            <div class="modal-date-val">${t.returnDate}</div>
        </div>
        <div class="modal-date-block">
            <div class="modal-date-label">Duration</div>
            <div class="modal-date-val">${t.duration}</div>
        </div>
    `;

    // Included items
    document.getElementById('modal-included').innerHTML = t.included
        .map((item) => `<span class="included-item">✓ ${item}</span>`)
        .join('');

    // Action buttons
    const actions = document.getElementById('modal-actions');

    if (t.status === 'sold') {
        actions.innerHTML = `
            <button class="btn-ghost" onclick="openNotify()">
                Notify Me When Available
            </button>
        `;
    } else {
        const waMsg = encodeURIComponent(
            `Hi ROVA! I want to book a seat for the ${t.title} trip on ${t.depart}`
        );
        actions.innerHTML = `
            <a href="https://wa.me/254729270813?text=${waMsg}"
               target="_blank"
               class="btn-primary">
                Book via WhatsApp →
            </a>
            <button class="btn-ghost" onclick="closeModal()">Close</button>
        `;
    }

    // Open modal and lock scroll
    document.getElementById('trip-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('trip-modal').classList.remove('open');
    document.body.style.overflow = '';
}

// Close modal when clicking outside the box
document.getElementById('trip-modal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});


/* ── Notify Modal ───────────────────────────────────────────── */
function openNotify() {
    closeModal();
    document.getElementById('notify-modal').classList.add('open');
}

function closeNotify() {
    document.getElementById('notify-modal').classList.remove('open');
}

function handleNotify(btn) {
    btn.textContent      = 'Done ✓';
    btn.style.background = '#25D366';

    setTimeout(() => {
        closeNotify();
        btn.textContent      = 'Notify Me';
        btn.style.background = '';
    }, 2000);
}


/* ── Trip Filter ────────────────────────────────────────────── */
function filterTrips(status, btn) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    // Show / hide cards
    document.querySelectorAll('#trips-grid .trip-card').forEach((card) => {
        const show = status === 'all' || card.dataset.status === status;
        card.style.display = show ? 'block' : 'none';
    });
}


/* ── Suggest Form ───────────────────────────────────────────── */
function handleSuggest(e) {
    e.preventDefault();

    const btn = document.getElementById('suggest-btn');
    btn.textContent      = 'Suggestion Received ✓';
    btn.style.background = '#25D366';

    setTimeout(() => {
        btn.textContent      = 'Drop the Suggestion →';
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}


/* ── Contact Form ───────────────────────────────────────────── */
function handleContact(e) {
    e.preventDefault();

    const btn = document.getElementById('contact-btn');
    btn.textContent      = 'Message Sent ✓';
    btn.style.background = '#25D366';

    setTimeout(() => {
        btn.textContent      = 'Send Message →';
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}


/* ── Community Voting ───────────────────────────────────────── */
function vote(btn) {
    // Prevent double voting
    if (btn.classList.contains('voted')) return;

    btn.classList.add('voted');
    btn.textContent = '✓ Voted';

    // Increment count
    const countEl = btn.closest('.sug-votes').querySelector('.vote-count');
    countEl.textContent = parseInt(countEl.textContent) + 1;
}


/* ── Keyboard Shortcuts ─────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeNotify();
    }
});
