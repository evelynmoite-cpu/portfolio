    </main>

    <footer class="footer">
        <div class="container">
            <div class="logo" style="font-size: 2rem; margin-bottom: 1rem;">
                Afri-<span>Tech</span> Solutions
            </div>
            <p class="slogan">Innovative solutions for Africa's tech challenges</p>
            
            <div class="social-links">
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="LinkedIn">💼</a>
            </div>
            
            <?php
            wp_nav_menu(array(
                'theme_location' => 'footer-menu',
                'menu_class' => 'nav-menu',
                'container' => false
            ));
            ?>
            
            <p style="margin-top: 2rem; opacity: 0.7;">
                &copy; <?php echo date('Y'); ?> Afri-Tech Solutions. All rights reserved.
            </p>
        </div>
    </footer>

    <?php wp_footer(); ?>
</body>
</html>