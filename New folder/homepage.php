<?php
/*
Template Name: Homepage Template
*/
get_header();
?>

<!-- Hero Section -->
<section class="hero">
    <div class="container">
        <h1>Innovative Solutions for Africa's Tech Challenges</h1>
        <p class="slogan">Bridging technology gaps with locally-relevant, cutting-edge solutions</p>
        <a href="#contact" class="cta-button">Get Started Today</a>
    </div>
</section>

<!-- Services Section -->
<section class="services" id="services">
    <div class="container">
        <h2 class="section-title">Our Services</h2>
        <div class="services-grid">
            <div class="service-card">
                <div class="service-icon">💻</div>
                <h3>Custom Software Development</h3>
                <p>Tailored solutions designed specifically for African business environments and challenges.</p>
            </div>
            
            <div class="service-card">
                <div class="service-icon">📱</div>
                <h3>Mobile App Solutions</h3>
                <p>iOS and Android applications optimized for varying network conditions across Africa.</p>
            </div>
            
            <div class="service-card">
                <div class="service-icon">☁️</div>
                <h3>Cloud Infrastructure</h3>
                <p>Scalable cloud solutions with local data sovereignty considerations.</p>
            </div>
            
            <div class="service-card">
                <div class="service-icon">🔒</div>
                <h3>Cybersecurity</h3>
                <p>Protecting your digital assets with robust security frameworks.</p>
            </div>
            
            <div class="service-card">
                <div class="service-icon">📊</div>
                <h3>Data Analytics</h3>
                <p>Transform your data into actionable insights for the African market.</p>
            </div>
            
            <div class="service-card">
                <div class="service-icon">🛠️</div>
                <h3>IT Consulting</h3>
                <p>Strategic technology guidance for businesses expanding in Africa.</p>
            </div>
        </div>
    </div>
</section>

<!-- Case Studies Section -->
<section class="case-studies" id="case-studies">
    <div class="container">
        <h2 class="section-title">Success Stories</h2>
        <div class="services-grid">
            <div class="service-card">
                <h3>FinTech Mobile Banking</h3>
                <p>Revolutionized mobile banking for 50,000+ users in East Africa with 99.9% uptime.</p>
                <a href="#" class="cta-button" style="background: var(--charcoal);">Read Case Study</a>
            </div>
            
            <div class="service-card">
                <h3>Agricultural Tech Platform</h3>
                <p>Connected 10,000+ farmers to markets using our custom platform, increasing incomes by 40%.</p>
                <a href="#" class="cta-button" style="background: var(--charcoal);">Read Case Study</a>
            </div>
            
            <div class="service-card">
                <h3>Healthcare Data System</h3>
                <p>Implemented electronic health records for clinics serving 500,000+ patients annually.</p>
                <a href="#" class="cta-button" style="background: var(--charcoal);">Read Case Study</a>
            </div>
        </div>
    </div>
</section>

<!-- Blog Preview Section -->
<section class="blog-preview" id="blog">
    <div class="container">
        <h2 class="section-title">Latest Insights</h2>
        <div class="services-grid">
            <div class="service-card">
                <h3>The Future of Tech in East Africa</h3>
                <p>Exploring emerging trends and opportunities in the regional technology landscape.</p>
                <a href="#" class="cta-button" style="background: var(--deep-green);">Read Article</a>
            </div>
            
            <div class="service-card">
                <h3>Overcoming Infrastructure Challenges</h3>
                <p>How we're building resilient solutions despite connectivity limitations.</p>
                <a href="#" class="cta-button" style="background: var(--deep-green);">Read Article</a>
            </div>
            
            <div class="service-card">
                <h3>Local Talent Development</h3>
                <p>Our approach to nurturing the next generation of African tech leaders.</p>
                <a href="#" class="cta-button" style="background: var(--deep-green);">Read Article</a>
            </div>
        </div>
    </div>
</section>

<!-- Contact Section -->
<section class="contact" id="contact">
    <div class="container">
        <h2 class="section-title">Get In Touch</h2>
        <div class="contact-form">
            <form action="#" method="POST">
                <div class="form-group">
                    <input type="text" name="name" placeholder="Your Name" required>
                </div>
                <div class="form-group">
                    <input type="email" name="email" placeholder="Your Email" required>
                </div>
                <div class="form-group">
                    <input type="text" name="subject" placeholder="Subject" required>
                </div>
                <div class="form-group">
                    <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" class="cta-button">Send Message</button>
            </form>
        </div>
    </div>
</section>

<?php get_footer(); ?>