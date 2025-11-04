<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php bloginfo('name'); ?> - <?php bloginfo('description'); ?></title>
    <?php wp_head(); ?>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body <?php body_class(); ?>>

<header class="header">
    <nav class="navbar container">
        <a href="<?php echo home_url(); ?>" class="logo">
            Afri-<span>Tech</span> Solutions
        </a>
        
        <?php
        wp_nav_menu(array(
            'theme_location' => 'primary-menu',
            'menu_class' => 'nav-menu',
            'container' => false
        ));
        ?>
    </nav>
</header>

<main>