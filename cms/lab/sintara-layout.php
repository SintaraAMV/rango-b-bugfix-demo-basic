<?php
/**
 * Plugin Name: Sintara layout repair lab
 * Description: Synthetic demo only. Scoped responsive layout correction.
 * Version: 0.1.0
 */
if (!defined('ABSPATH')) { exit; }
add_action('wp_enqueue_scripts', function () {
    if (!is_front_page()) { return; }
    $id = get_queried_object_id();
    if (get_post_meta($id, '_elementor_edit_mode', true) !== 'builder') { return; }
    $fixed = get_option('sintara_demo_fixed', '0') === '1';
    wp_register_style('sintara-layout-demo', false, [], '0.1.0');
    wp_enqueue_style('sintara-layout-demo');
    $css = '
    .sintara-demo-hero { background:#edf3f8; padding:48px 32px; min-height:300px; box-sizing:border-box; }
    .sintara-demo-hero h1 { color:#18334b; font-size:clamp(2rem,6vw,3.5rem); }
    .sintara-demo-services { padding:32px; box-sizing:border-box; }
    ';
    $css .= $fixed
        ? 'body .sintara-demo-hero { width:100%; max-width:960px; min-width:0; margin-inline:auto; } @media(max-width:600px){ .sintara-demo-hero,.sintara-demo-services{padding:24px 16px;} }'
        : 'body .sintara-demo-hero { width:960px; min-width:960px; max-width:none; margin-inline:0; }';
    wp_add_inline_style('sintara-layout-demo', $css);
}, 99);
