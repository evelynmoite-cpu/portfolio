<?php
// Theme setup
function afri_tech_theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Register navigation menus
    register_nav_menus(array(
        'primary-menu' => __('Primary Menu', 'afri-tech'),
        'footer-menu' => __('Footer Menu', 'afri-tech')
    ));
}
add_action('after_setup_theme', 'afri_tech_theme_setup');

// Enqueue styles and scripts
function afri_tech_scripts() {
    // Main stylesheet
    wp_enqueue_style('afri-tech-style', get_stylesheet_uri());
    
    // Custom CSS
    wp_enqueue_style('afri-tech-custom', get_template_directory_uri() . '/assets/css/custom.css');
    
    // JavaScript
    wp_enqueue_script('afri-tech-script', get_template_directory_uri() . '/assets/js/script.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'afri_tech_scripts');

// Custom Post Type for Services
function create_services_post_type() {
    register_post_type('services',
        array(
            'labels' => array(
                'name' => __('Services'),
                'singular_name' => __('Service')
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
            'menu_icon' => 'dashicons-admin-tools',
        )
    );
}
add_action('init', 'create_services_post_type');

// Custom Post Type for Case Studies
function create_case_studies_post_type() {
    register_post_type('case-studies',
        array(
            'labels' => array(
                'name' => __('Case Studies'),
                'singular_name' => __('Case Study')
            ),
            'public' => true,
            'has_archive' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
            'menu_icon' => 'dashicons-portfolio',
        )
    );
}
add_action('init', 'create_case_studies_post_type');
?>