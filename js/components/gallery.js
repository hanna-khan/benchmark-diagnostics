const COLLECTION = '../assets/images/pathart/collection/';

// Content source: "PathArt: Poetry of Patterns" brief. Ordered by display order.
const pathartCases = [
    {
        id: 'totem-pole',
        order: 1,
        title: 'Totem Pole',
        caption: 'Mastery of a Molecular Smith',
        diagnosis: 'Verruca',
        description: [
            'Histopathology is, in many ways, both a science and a visual art. Beneath the objective language of diagnosis lies a deeply human process of pattern recognition. The microscope does not merely reveal disease; sometimes it reveals unexpected echoes of sculpture, architecture, and culture.',
            'In this piece, the master carver is not a woodsmith but a molecular smith: the human papillomavirus (HPV).'
        ],
        category: 'Pareidolia (Cultural, Mystical)',
        image: `${COLLECTION}totem-pole.jpg`,
        alt: 'Verruca under the microscope, its columns of epidermis resembling carved totem poles.',
        compare: [{ image: `${COLLECTION}totem-pole-compare-1.jpg`, label: 'Carved totem poles' }],
        link: { href: 'blog-totem-poles-under-the-scope.html', label: 'Read: Totem Poles Under the Scope' },
        featured: true
    },
    {
        id: 'dilapidated-wall',
        order: 2,
        title: 'Dilapidated Wall',
        caption: 'Ruins',
        diagnosis: 'Wood splinter',
        description: [
            'A biopsy of a finger-prick injury reveals a wood splinter with degenerating plant cells and fractured cellular architecture. The orderly arrangement of the cells, interrupted by irregular cracks and gaps, resembles a dilapidated wall unearthed at an archaeological excavation site.',
            'Beyond causing physical injury, wood splinters may introduce environmental fungi, occasionally resulting in infections such as phaeohyphomycosis or sporotrichosis.'
        ],
        lesson: 'The microscope doesn\'t just reveal disease; sometimes it reveals unexpected echoes of other professions and pursuits.',
        category: 'Pareidolia (Archaeological, Botanical)',
        image: `${COLLECTION}dilapidated-wall.jpg`,
        alt: 'Wood splinter with rows of degenerating plant cells interrupted by cracks, resembling an old wall.',
        compare: [{ image: `${COLLECTION}dilapidated-wall-compare-1.jpg`, label: 'Weathered brick wall' }],
        featured: true
    },
    {
        id: 'reluctant-ducky',
        order: 3,
        title: 'Reluctant Ducky',
        caption: 'Move forward or go back',
        diagnosis: 'Fragmented biopsy of a keratosis',
        description: ['Sometimes, the pathologist has no idea which way the process is moving, progressing or regressing.'],
        category: 'Pareidolia (Animal)',
        image: `${COLLECTION}reluctant-ducky.jpg`,
        alt: 'Fragment of a keratosis biopsy shaped like a duck looking back over its shoulder.',
        compare: [
            { image: `${COLLECTION}reluctant-ducky-compare-1.jpg`, label: 'Duck silhouette' },
            { image: `${COLLECTION}reluctant-ducky-compare-2.jpg`, label: 'Goose sketch' }
        ]
    },
    {
        id: 'netting',
        order: 4,
        title: 'Netting',
        diagnosis: 'Tangential section of epidermis and papillary dermis',
        description: ['Tangential sections can cause diagnostic difficulty and can produce unexpected delightful patterns.'],
        category: 'Geometric, Reticular',
        image: `${COLLECTION}netting.jpg`,
        alt: 'Tangential section of epidermis forming a net-like pattern of rounded papillae.',
        compare: [
            { image: `${COLLECTION}netting-compare-1.jpg`, label: 'Bubbles' },
            { image: `${COLLECTION}netting-compare-2.jpg`, label: 'Honeycomb' },
            { image: `${COLLECTION}netting-compare-3.jpg`, label: 'Graphene' }
        ],
        featured: true
    },
    {
        id: 'lace',
        order: 5,
        title: 'Lace',
        diagnosis: 'Fat necrosis',
        description: ['Traumatized fat cells (lipocytes or adipocytes) release fat in the interstitium, which is cleaned up by macrophages called foamy histiocytes.'],
        category: 'Pareidolia (Reticular)',
        image: `${COLLECTION}lace.jpg`,
        alt: 'Fat necrosis with empty fat spaces outlined by foamy histiocytes, resembling lace.',
        compare: [
            { image: `${COLLECTION}lace-compare-1.jpg`, label: 'Lace mesh' },
            { image: `${COLLECTION}lace-compare-2.jpg`, label: 'Net fabric' },
            { image: `${COLLECTION}lace-compare-3.jpg`, label: 'Crochet net' }
        ]
    },
    {
        id: 'sailboat',
        order: 6,
        title: 'Sailboat',
        caption: 'Sailing Through a Microscopic Sea',
        diagnosis: 'Inflammatory crust (scab)',
        description: ['A familiar feature of a healing skin wound—something we occasionally peel off, only to regret exposing the tender surface beneath. When submitted for microscopic examination, these crusty fragments may float in the specimen bottle like little sailboats. A bumpy ride with the laboratory courier may bring their brief voyage to an end, sending them to the bottom of the bottle. Yet, under the microscope, one seems ready to sail again.'],
        category: 'Pareidolia (Object)',
        image: `${COLLECTION}sailboat.jpg`,
        alt: 'Fragment of inflammatory crust shaped like a small sailboat.',
        compare: [{ image: `${COLLECTION}sailboat-compare-1.jpg`, label: 'Sailboat illustration' }]
    },
    {
        id: 'flowerface',
        order: 7,
        title: 'Flowerface',
        diagnosis: 'Colon, CEA stain',
        description: ['Suspended, monotonous colonic glands resemble patterned water lilies, though their rosetted appearance is more like daisies.'],
        category: 'Pareidolia (Floral, Botany)',
        image: `${COLLECTION}flowerface.jpg`,
        alt: 'Cross-sectioned colonic glands with CEA stain forming rosettes like a field of daisies.',
        compare: [{ image: `${COLLECTION}flowerface-compare-1.jpg`, label: 'Daisies' }]
    },
    {
        id: 'dense-galactic-core',
        order: 8,
        title: 'Dense Galactic Core',
        diagnosis: 'Dermatophytoma, PAS',
        description: ['The two prominent, concentric circular structures at the bottom, plus one partially seen on the side—especially the larger, brightly glowing sphere encased in a dark ring—resemble massive elliptical galaxies or gravitational lensing arcs surrounded by dark dust lanes.'],
        category: 'Pareidolia (Space)',
        image: `${COLLECTION}dense-galactic-core.jpg`,
        alt: 'PAS-stained dermatophytoma with glowing circular structures ringed in dark, like galaxies.',
        compare: [{ image: `${COLLECTION}dense-galactic-core-compare-1.jpg`, label: 'Elliptical galaxies and lensing arcs' }],
        featured: true
    },
    {
        id: 'racemose-lymphatic',
        order: 9,
        title: 'Racemose Lymphatic',
        diagnosis: 'Dermal nevus with lymphatic access',
        description: ['Melanocytes in benign nevi (a redundant term) can access lymphatics and find a home in a subcapsular lymph node without implying aggression. This nest, though, seems to enjoy a bit of fun along the way to its second home.'],
        lesson: 'The botryose nest appears to be held together by fibrous tissue. Are they packaged like this in the dermis, or is the wrapping a prerequisite for lymphatic access? Part of the packaging appears to be attached to the lymphatic valve.',
        category: 'Pareidolia (Biological process, Botany)',
        image: `${COLLECTION}racemose-lymphatic.jpg`,
        alt: 'Grape-like nest of nevus cells inside a dermal lymphatic channel.',
        compare: [{ image: `${COLLECTION}racemose-lymphatic-compare-1.jpg`, label: 'Bunch of grapes' }]
    },
    {
        id: 'intact-brick-wall',
        order: 10,
        title: 'Intact Brick Wall',
        caption: 'Every single brick of this pink brick wall has its own peephole.',
        diagnosis: 'Hypertrophic stratum corneum',
        description: [
            'A tangential section through hyperkeratotic stratum corneum (thick acral skin or a callosity) with compacted, anucleate corneocyte columns (orthokeratotic plugs) filling the surface dermatoglyphic furrows, separated by pale, less-compacted parakeratotic or hydrated basket-weave clefts along the papillary ridges.',
            'The structure has three components:'
        ],
        points: [
            '<strong>Polygonal pink “bricks”:</strong> cross-cut columns of dense, eosinophilic, laminated orthokeratin corresponding to the epidermal ridges/cristae.',
            '<strong>Pale white septa:</strong> the intervening zones of looser, refractive keratin overlying the dermal papillae, creating a natural grid.',
            '<strong>Concentric “eyes”:</strong> cross-sectioned acrosyringia (intraepidermal eccrine sweat ducts) spiraling straight up through the thick corneal layer—each with a crisp central lumen and concentric periductal keratin cuff.'
        ],
        lesson: 'Tangential sections are worth studying; they unveil hidden clues!',
        category: 'Pareidolia (Structure)',
        image: `${COLLECTION}intact-brick-wall.jpg`,
        alt: 'Tangential section of thick stratum corneum forming pink polygonal bricks, each with a small central duct.',
        compare: [{ image: `${COLLECTION}intact-brick-wall-compare-1.jpg`, label: 'Stone wall' }]
    },
    {
        id: 'shield',
        order: 11,
        title: 'Shield',
        diagnosis: 'Keratin whorl',
        description: ['The shield-shaped keratin whorl represents its actual function of shielding the body surface from exogenous harm.'],
        category: 'Mimetic (Déjà pareidolia)',
        image: `${COLLECTION}shield.jpg`,
        alt: 'Shield-shaped keratin whorl with layered purple keratin.',
        compare: [{ image: `${COLLECTION}shield-compare-1.jpg`, label: 'The whorl as a shield' }]
    },
    {
        id: 'arborization',
        order: 12,
        title: 'Arborization',
        caption: 'Where Nothing Was Meant to Show',
        diagnosis: 'Rearranged mounting medium at the slide edge',
        description: ['At the periphery of a microscopic slide, the mounting medium has rearranged itself into delicate, branching patterns reminiscent of winter twigs. Neither biological nor pathological, these formations are incidental artifacts of slide preparation. Yet their graceful arrangement invites a moment of artistic distraction.'],
        lesson: 'Artistic Distraction — Even where there is nothing to diagnose, there may be something to admire.',
        category: 'Almost Unnoticed',
        image: `${COLLECTION}arborization.jpg`,
        alt: 'Mounting medium at the slide edge forming branching, twig-like patterns.',
        compare: [{ image: `${COLLECTION}arborization-2.jpg`, label: 'Alternate view' }]
    },
    // Images supplied without notes yet; replace each with a full entry once titled.
    ...Array.from({ length: 16 }, (_, index) => {
        const number = String(index + 1).padStart(2, '0');
        return {
            id: `untitled-${number}`,
            order: 13 + index,
            title: `Untitled ${number}`,
            diagnosis: 'Notes coming soon',
            description: ['Title, diagnosis, and notes for this image are coming soon.'],
            category: 'Untitled',
            image: `${COLLECTION}untitled/pathart-untitled-${number}.jpg`,
            alt: `Untitled PathArt micrograph ${number}.`,
            compare: []
        };
    })
].map(item => ({ ...item, plate: `Plate ${String(item.order).padStart(2, '0')}`, group: item.category.replace(/\s*\(.*$/, '').split(',')[0] }));

document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.querySelector('.gallery-grid');
    const loadMoreButton = document.querySelector('.section-action .button, .section-action .pill');
    const categorySelect = document.querySelector('.gallery-controls select[aria-label="Filter gallery by category"]');
    const searchInput = document.querySelector('.gallery-search input');
    const featuredImage = document.querySelector('.pathart-featured-image img');
    const featuredCaption = document.querySelector('.pa-featured-caption');
    const featuredDotsContainer = document.querySelector('.gallery-dots');
    const featuredPrevButton = document.querySelector('.gallery-arrow-left');
    const featuredNextButton = document.querySelector('.gallery-arrow-right');
    const detailMainImage = document.querySelector('.pathart-detail-main img');
    const detailViewLabel = document.querySelector('.pathart-detail-main figcaption');
    const detailPlate = document.querySelector('.pa-detail-plate');
    const detailTagline = document.querySelector('.pa-detail-tagline');
    const detailTitle = document.querySelector('.pathart-details-content > h2');
    const detailDiagnosis = document.querySelector('[data-field="diagnosis"]');
    const detailCategory = document.querySelector('[data-field="category"]');
    const detailThumbnailContainer = document.querySelector('.pathart-thumbnails');
    const detailActions = document.querySelectorAll('.pathart-detail-actions a[data-image-action]');
    const detailLink = document.querySelector('.pa-related-link');
    const educationText = document.querySelector('.pathart-education-text');
    const lessonBox = document.querySelector('.learning-points');
    const lessonText = document.querySelector('.learning-points p:not(.kicker)');
    const setButtonLabel = (button, label) => {
        if (!button) return;
        const span = button.querySelector('span');
        if (span) span.textContent = label;
        else button.textContent = label;
    };
    const INITIAL_COUNT = 6;
    const state = {
        filteredItems: [...pathartCases],
        isGalleryExpanded: false,
        featuredIndex: 0
    };

    const getFeaturedItems = () => pathartCases.filter(item => item.featured);
    const openFeatured = () => updateSelectedCase(getFeaturedItems()[state.featuredIndex]);

    const updateFeaturedCarousel = () => {
        const featuredItems = getFeaturedItems();
        const item = featuredItems[state.featuredIndex];
        if (!item || !featuredImage) return;

        featuredImage.src = item.image;
        featuredImage.alt = item.alt;
        if (featuredCaption) {
            featuredCaption.innerHTML = `<span>${item.plate} · ${item.diagnosis}</span><strong>${item.title}</strong>`;
        }

        if (!featuredDotsContainer) return;
        featuredDotsContainer.innerHTML = featuredItems.map((featuredItem, index) => `
            <button type="button" class="gallery-dot ${index === state.featuredIndex ? 'active' : ''}" aria-label="Show ${featuredItem.title}" data-feature-index="${index}"></button>
        `).join('');

        featuredDotsContainer.querySelectorAll('.gallery-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                state.featuredIndex = Number(dot.dataset.featureIndex);
                updateFeaturedCarousel();
            });
        });
    };

    const updateDetailView = item => {
        if (!item) return;

        const views = [
            { label: 'Under the microscope', image: item.image, alt: item.alt, fit: 'cover' },
            ...item.compare.map(view => ({ label: view.label, image: view.image, alt: `${view.label}, for comparison with ${item.title}.`, fit: 'contain' }))
        ];
        const applyView = view => {
            detailMainImage.src = view.image;
            detailMainImage.alt = view.alt;
            detailMainImage.style.objectFit = view.fit;
            if (detailViewLabel) detailViewLabel.textContent = view.label;
            detailActions.forEach(action => {
                action.href = view.image;
                if (action.hasAttribute('download')) action.setAttribute('download', `${item.id}.jpg`);
            });
        };

        applyView(views[0]);
        if (detailPlate) detailPlate.textContent = item.plate;
        if (detailTagline) {
            detailTagline.hidden = !item.caption;
            detailTagline.textContent = item.caption || '';
        }
        detailTitle.textContent = item.title;
        if (detailDiagnosis) detailDiagnosis.textContent = item.diagnosis;
        if (detailCategory) detailCategory.textContent = item.category;

        if (educationText) {
            educationText.innerHTML = item.description.map(paragraph => `<p class="pa-case-summary">${paragraph}</p>`).join('') +
                (item.points ? `<ul class="pa-case-points">${item.points.map(point => `<li>${point}</li>`).join('')}</ul>` : '');
        }
        if (lessonBox) {
            lessonBox.hidden = !item.lesson;
            if (lessonText) lessonText.textContent = item.lesson || '';
        }
        if (detailLink) {
            detailLink.hidden = !item.link;
            if (item.link) {
                detailLink.href = item.link.href;
                setButtonLabel(detailLink, item.link.label);
            }
        }

        detailThumbnailContainer.hidden = views.length < 2;
        detailThumbnailContainer.innerHTML = views.map((view, index) => `
            <button type="button" class="detail-thumbnail-button ${index === 0 ? 'active' : ''}" data-detail-index="${index}" aria-label="Show ${view.label}" title="${view.label}">
                <img src="${view.image}" alt="" loading="lazy" style="object-fit: ${view.fit};" />
            </button>
        `).join('');

        detailThumbnailContainer.querySelectorAll('.detail-thumbnail-button').forEach(button => {
            button.addEventListener('click', () => {
                applyView(views[Number(button.dataset.detailIndex)]);
                detailThumbnailContainer.querySelectorAll('.detail-thumbnail-button')
                    .forEach(innerButton => innerButton.classList.toggle('active', innerButton === button));
            });
        });
    };

    const updateSelectedCase = item => {
        updateDetailView(item);
        document.getElementById('image-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const renderGallery = () => {
        if (!galleryGrid) return;
        if (!state.filteredItems.length) {
            galleryGrid.innerHTML = '<p class="gallery-empty-state">No matching images found.</p>';
            if (loadMoreButton) loadMoreButton.style.display = 'none';
            return;
        }

        galleryGrid.innerHTML = state.filteredItems.map((item, index) => `
            <article class="gallery-card ${index >= INITIAL_COUNT && !state.isGalleryExpanded ? 'gallery-card-hidden' : ''} ${index >= INITIAL_COUNT && state.isGalleryExpanded ? 'gallery-card-revealed' : ''}" tabindex="0" role="button" aria-label="Open ${item.title} details" data-gallery-id="${item.id}">
                <img src="${item.image}" alt="${item.alt}" loading="lazy" />
                <h3>${item.title}</h3>
                <p>${item.plate} · ${item.diagnosis}</p>
            </article>
        `).join('');

        galleryGrid.querySelectorAll('.gallery-card').forEach(card => {
            const openItem = () => {
                const item = pathartCases.find(entry => entry.id === card.dataset.galleryId);
                if (item) updateSelectedCase(item);
            };
            card.addEventListener('click', openItem);
            card.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openItem();
                }
            });
        });

        const hasHiddenItems = state.filteredItems.length > INITIAL_COUNT;
        if (loadMoreButton) {
            loadMoreButton.style.display = hasHiddenItems ? 'inline-flex' : 'none';
            setButtonLabel(loadMoreButton, state.isGalleryExpanded ? 'Show Less' : 'View Full Gallery');
            loadMoreButton.setAttribute('aria-expanded', String(state.isGalleryExpanded));
        }
    };

    const populateFilterOptions = () => {
        const groups = [...new Set(pathartCases.map(item => item.group))];
        categorySelect.innerHTML = ['<option value="all">All Categories</option>', ...groups.map(group => `<option value="${group}">${group}</option>`)].join('');
    };

    const applyFilters = () => {
        const category = categorySelect.value;
        const search = searchInput.value.trim().toLowerCase();

        state.filteredItems = pathartCases.filter(item => {
            const searchableText = [item.title, item.caption, item.diagnosis, item.category, item.lesson, ...item.description].join(' ').toLowerCase();
            return (category === 'all' || item.group === category) &&
                (!search || searchableText.includes(search));
        });

        state.isGalleryExpanded = false;
        renderGallery();
    };

    loadMoreButton?.addEventListener('click', () => {
        state.isGalleryExpanded = !state.isGalleryExpanded;
        renderGallery();
        if (!state.isGalleryExpanded) document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    featuredImage?.addEventListener('click', openFeatured);
    document.querySelector('.pa-featured-open')?.addEventListener('click', openFeatured);

    featuredPrevButton?.addEventListener('click', () => {
        const featuredItems = getFeaturedItems();
        state.featuredIndex = (state.featuredIndex - 1 + featuredItems.length) % featuredItems.length;
        updateFeaturedCarousel();
    });

    featuredNextButton?.addEventListener('click', () => {
        const featuredItems = getFeaturedItems();
        state.featuredIndex = (state.featuredIndex + 1) % featuredItems.length;
        updateFeaturedCarousel();
    });

    if (categorySelect && searchInput) {
        populateFilterOptions();
        categorySelect.addEventListener('change', applyFilters);
        searchInput.addEventListener('input', applyFilters);
    }
    updateFeaturedCarousel();
    updateDetailView(pathartCases[0]);
    renderGallery();
});
