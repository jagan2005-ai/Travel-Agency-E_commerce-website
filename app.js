const defaultConfig = {
            site_title: "Explore Odisha",
            hero_title: "Discover the Mystical Beauty of Odisha",
            hero_subtitle: "Journey through ancient temples, pristine beaches, and untamed wilderness",
            search_placeholder: "Search destinations in Odisha..."
        };

        // Data SDK handler
        const dataHandler = {
            onDataChanged(data) {
                // Update UI with stored data if needed
                console.log('Data updated:', data.length, 'records');
            }
        };

        // Destination database (simulating backend)
        const destinations = {
            'puri': {
                name: 'Puri',
                description: 'Puri is a sacred coastal city in Odisha, renowned for the magnificent Jagannath Temple and its pristine golden beaches. This holy city attracts millions of pilgrims and tourists annually, offering a perfect blend of spirituality and natural beauty.',
                bestTime: 'October to March (Pleasant weather)',
                attractions: 'Jagannath Temple, Puri Beach, Gundicha Temple, Lokanath Temple, Swargadwar Beach',
                packages: 'Beach Resort Package: ₹3,500/night | Temple Darshan Tour: ₹2,500/person | Spiritual Retreat: ₹4,200/person',
                activities: 'Beach activities, Temple visits, Sand art viewing, Local shopping, Cultural performances, Rath Yatra festival'
            },
            'konark': {
                name: 'Konark Sun Temple',
                description: 'The Konark Sun Temple is a UNESCO World Heritage Site and architectural marvel of ancient India. Built in the 13th century, this temple is designed as a colossal chariot with intricately carved stone wheels, pillars, and walls depicting various aspects of life.',
                bestTime: 'October to March (Cool and pleasant)',
                attractions: 'Sun Temple, Konark Beach, Archaeological Museum, Ramchandi Temple, Kurma Temple',
                packages: 'Heritage Photography Tour: ₹1,800/person | Architecture Walk: ₹2,200/person | Sunrise Special: ₹2,800/person',
                activities: 'Temple exploration, Photography, Beach walks, Cultural shows, Archaeological tours, Konark Dance Festival'
            },
            'chilika': {
                name: 'Chilika Lake',
                description: 'Chilika Lake is Asia\'s largest brackish water lagoon and a designated Ramsar Wetland site. This biodiversity hotspot is famous for its resident and migratory birds, playful dolphins, and scenic islands, making it a paradise for nature lovers.',
                bestTime: 'November to February (Migratory season)',
                attractions: 'Dolphin Point, Nalaban Bird Sanctuary, Kalijai Temple, Breakfast Island, Honeymoon Island',
                packages: 'Eco Tourism Package: ₹4,200/person | Bird Watching Tour: ₹3,800/person | Dolphin Safari: ₹3,200/person',
                activities: 'Boat rides, Bird watching, Dolphin spotting, Island visits, Photography, Fishing experiences'
            },
            'similipal': {
                name: 'Similipal National Park',
                description: 'Similipal National Park is a magnificent tiger reserve and biosphere reserve known for its rich biodiversity, stunning waterfalls, and tribal culture. Home to tigers, elephants, leopards, and over 200 bird species, it offers an authentic wilderness experience.',
                bestTime: 'November to June (Park open season)',
                attractions: 'Barehipani Falls, Joranda Falls, Sitakund Waterfall, Chahala Waterfall, Tribal villages',
                packages: 'Wildlife Safari Package: ₹5,500/person | Nature Photography Tour: ₹4,800/person | Tribal Culture Experience: ₹6,200/person',
                activities: 'Tiger safari, Elephant spotting, Waterfall visits, Tribal village tours, Nature walks, Bird watching'
            },
            'daringbadi': {
                name: 'Daringbadi Hill Station',
                description: 'Known as the "Kashmir of Odisha", Daringbadi is a picturesque hill station famous for its cool climate, coffee plantations, and breathtaking natural beauty. This serene destination offers a perfect escape from the tropical heat.',
                bestTime: 'October to March (Pleasant weather)',
                attractions: 'Hill View Point, Coffee Gardens, Lover\'s Point, Doluri River, Pine forests',
                packages: 'Hill Station Retreat: ₹4,500/person | Coffee Plantation Tour: ₹3,200/person | Nature Photography: ₹4,800/person',
                activities: 'Hill station tours, Coffee plantation visits, Nature photography, Trekking, Camping, Sunrise viewing'
            },
            'bhubaneswar': {
                name: 'Bhubaneswar Temple City',
                description: 'Bhubaneswar, the capital of Odisha, is known as the "Temple City of India" with over 500 ancient temples showcasing magnificent Kalinga architecture. This modern city beautifully preserves its rich cultural heritage while embracing contemporary development.',
                bestTime: 'October to March (Pleasant weather)',
                attractions: 'Lingaraj Temple, Khandagiri Caves, Udayagiri Caves, Rajarani Temple, Mukteshwar Temple, State Museum',
                packages: 'Temple Circuit Tour: ₹2,800/person | Heritage Walk: ₹2,200/person | Cultural Experience: ₹3,500/person',
                activities: 'Temple visits, Cave exploration, Museum tours, Cultural experiences, Handicraft shopping, Food tours'
            }
        };

        let currentRecordCount = 0;

        // Initialize application
        async function initializeApp() {
            // Initialize Data SDK
            if (window.dataSdk) {
                const initResult = await window.dataSdk.init(dataHandler);
                if (!initResult.isOk) {
                    console.error('Failed to initialize Data SDK');
                }
            }

            // Initialize Element SDK
            if (window.elementSdk) {
                window.elementSdk.init({
                    defaultConfig,
                    onConfigChange,
                    mapToCapabilities,
                    mapToEditPanelValues
                });
            }

            // Hide loading screen
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 1500);
        }

        // Page navigation
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });

            // Show selected page
            document.getElementById(pageId + '-page').classList.add('active');

            // Update navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            event.target.classList.add('active');

            // Hide search results when navigating away from home
            if (pageId !== 'home') {
                document.getElementById('search-results').style.display = 'none';
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Search functionality
        function searchDestination() {
            const searchInput = document.getElementById('search-input');
            const searchResults = document.getElementById('search-results');
            const query = searchInput.value.toLowerCase().trim();

            if (!query) {
                searchResults.style.display = 'none';
                return;
            }

            const destination = destinations[query];
            
            if (destination) {
                displayDestination(destination);
            } else {
                displayNoResults(query);
            }
            
            searchResults.style.display = 'block';
            searchResults.scrollIntoView({ behavior: 'smooth' });
        }

        function displayDestination(destination) {
            const searchResults = document.getElementById('search-results');
            searchResults.innerHTML = `
                <div class="destination-card">
                    <h3>${destination.name}</h3>
                    <p>${destination.description}</p>
                    <div class="destination-info">
                        <div class="info-item">
                            <h4>🗓 Best Time to Visit</h4>
                            <p>${destination.bestTime}</p>
                        </div>
                        <div class="info-item">
                            <h4>🎯 Main Attractions</h4>
                            <p>${destination.attractions}</p>
                        </div>
                        <div class="info-item">
                            <h4>💰 Travel Packages</h4>
                            <p>${destination.packages}</p>
                        </div>
                        <div class="info-item">
                            <h4>🎪 Popular Activities</h4>
                            <p>${destination.activities}</p>
                        </div>
                    </div>
                </div>
            `;
        }

        function displayNoResults(query) {
            const searchResults = document.getElementById('search-results');
            searchResults.innerHTML = `
                <div class="no-results">
                    <h3>🔍 Destination Not Found</h3>
                    <p>Sorry, we couldn't find information about "<strong>${query}</strong>". Please try searching for:</p>
                    <p><strong>Available destinations:</strong> Puri, Konark, Chilika, Similipal, Daringbadi, Bhubaneswar</p>
                    <p>Or <a onclick="showPage('contact')" style="color: #00d4ff; cursor: pointer;">contact us</a> to plan a custom trip to your desired location!</p>
                </div>
            `;
        }

        // Search on Enter key
        document.addEventListener('DOMContentLoaded', function() {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        searchDestination();
                    }
                });
            }
        });

        // Quick search from destinations or footer
        function searchSpecific(destination) {
            showPage('home');
            setTimeout(() => {
                document.getElementById('search-input').value = destination.toLowerCase();
                searchDestination();
            }, 300);
        }

        // Package booking
        async function bookPackage(packageName) {
            if (currentRecordCount >= 999) {
                showNotification("Maximum limit of 999 bookings reached. Please contact us directly for new bookings.", 'error');
                return;
            }

            const submitBtn = event.target;
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Booking...';

            try {
                if (window.dataSdk) {
                    const bookingData = {
                        package_name: packageName,
                        name: 'Package Inquiry',
                        email: '',
                        phone: '',
                        destination: packageName,
                        message: `Interested in ${packageName} package`,
                        submitted_at: new Date().toISOString()
                    };

                    const result = await window.dataSdk.create(bookingData);
                    
                    if (result.isOk) {
                        showNotification(`Thank you for your interest in the ${packageName} package! We'll contact you soon with booking details and availability.`);
                        currentRecordCount++;
                    } else {
                        showNotification('Booking request failed. Please try again or contact us directly.', 'error');
                    }
                } else {
                    showNotification(`Thank you for your interest in the ${packageName} package! We'll contact you soon with booking details and availability.`);
                }
            } catch (error) {
                showNotification('Booking request failed. Please try again or contact us directly.', 'error');
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }

        // Form submission
        async function submitForm(event) {
            event.preventDefault();
            
            if (currentRecordCount >= 999) {
                showNotification("Maximum limit of 999 inquiries reached. Please call us directly at +91 98765 43210.", 'error');
                return;
            }

            const submitBtn = document.getElementById('submit-btn');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            try {
                const formData = new FormData(event.target);
                const inquiryData = {
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    destination: formData.get('destination') || 'General Inquiry',
                    message: formData.get('message') || 'No specific message',
                    package_name: 'Contact Form',
                    submitted_at: new Date().toISOString()
                };

                if (window.dataSdk) {
                    const result = await window.dataSdk.create(inquiryData);
                    
                    if (result.isOk) {
                        showNotification(`Thank you ${inquiryData.name}! Your inquiry has been received. We'll get back to you within 24 hours.`);
                        event.target.reset();
                        currentRecordCount++;
                    } else {
                        showNotification('Failed to send inquiry. Please try again or call us directly.', 'error');
                    }
                } else {
                    showNotification(`Thank you ${inquiryData.name}! Your inquiry has been received. We'll get back to you within 24 hours.`);
                    event.target.reset();
                }
            } catch (error) {
                showNotification('Failed to send inquiry. Please try again or call us directly.', 'error');
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }

        // Notification system
        function showNotification(message, type = 'success') {
            const notification = document.createElement('div');
            notification.className = 'notification';
            
            if (type === 'error') {
                notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
            }
            
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.5s ease';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 500);
            }, 5000);
        }

        // Element SDK functions
        async function onConfigChange(config) {
            // Update site title
            const siteTitleElement = document.getElementById('site-title');
            if (siteTitleElement) {
                siteTitleElement.textContent = config.site_title || defaultConfig.site_title;
            }

            // Update hero title
            const heroTitleElement = document.getElementById('hero-title');
            if (heroTitleElement) {
                heroTitleElement.textContent = config.hero_title || defaultConfig.hero_title;
            }

            // Update hero subtitle
            const heroSubtitleElement = document.getElementById('hero-subtitle');
            if (heroSubtitleElement) {
                heroSubtitleElement.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
            }

            // Update search placeholder
            const searchInputElement = document.getElementById('search-input');
            if (searchInputElement) {
                searchInputElement.placeholder = config.search_placeholder || defaultConfig.search_placeholder;
            }
        }

        function mapToCapabilities(config) {
            return {
                recolorables: [],
                borderables: [],
                fontEditable: undefined,
                fontSizeable: undefined
            };
        }

        function mapToEditPanelValues(config) {
            return new Map([
                ["site_title", config.site_title || defaultConfig.site_title],
                ["hero_title", config.hero_title || defaultConfig.hero_title],
                ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
                ["search_placeholder", config.search_placeholder || defaultConfig.search_placeholder]
            ]);
        }

        // Initialize app when DOM is loaded
        document.addEventListener('DOMContentLoaded', initializeApp);

        // Smooth scrolling for anchor links
        document.addEventListener('click', function(e) {
            if (e.target.matches('a[href^="#"]')) {
                e.preventDefault();
                const target = document.querySelector(e.target.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });

        // Removed stray embedded HTML <script> block that was accidentally added to this JavaScript file.
        // The original block injected Cloudflare challenge scripts/iframe and caused a syntax error ("'}' expected").
        // If you need to include such HTML, add it inside your HTML file (index.html) instead of this JS file.