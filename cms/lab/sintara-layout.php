<?php
/**
 * Plugin Name: Sintara layout repair lab
 * Description: Synthetic demo only. Scoped responsive layout correction.
 * Version: 0.3.0
 */
if (!defined('ABSPATH')) { exit; }
add_action('wp_head', function () {
    if (!is_front_page()) { return; }
    $id = get_queried_object_id();
    if (get_post_meta($id, '_elementor_edit_mode', true) !== 'builder') { return; }
    $fixed = get_option('sintara_demo_fixed', '0') === '1';
    // Render directly in the document head, after Elementor styles.
    // The explicit marker distinguishes an actual CSS fix from a missing stylesheet.
    echo '<style id="sintara-layout-demo-css" data-repair="' . ($fixed ? 'after' : 'before') . '">';
    echo '
    body .elementor-element.sintara-demo-hero {
      background:#edf3f8; padding:48px 32px; min-height:300px;
      box-sizing:border-box; margin-inline:auto;
    }
    .sintara-demo-hero h1 { color:#18334b; font-size:clamp(2rem,6vw,3.5rem); }
    .sintara-demo-services { padding:32px; box-sizing:border-box; }
    body .elementor-element.sintara-demo-hero {
      --width:100%; --min-width:0px; width:100%; max-width:960px; min-width:0;
    }
    ';
    echo '.sintara-demo-hero .elementor-widget-text-editor p {
      display:block; box-sizing:border-box; width:100%; max-width:100%; min-width:0;
      background:#dce8f1; border-left:4px solid #365b78; padding:16px;
      white-space:normal; overflow-wrap:anywhere;
    }';
    if ($fixed) {
        echo '@media(max-width:600px) {
          body .elementor-element.sintara-demo-hero {
            --width:100%; --min-width:0px; width:100%; min-width:0; max-width:100%;
            flex-shrink:1; padding:24px 16px;
          }
          .sintara-demo-services { padding:24px 16px; }
          body .sintara-demo-hero .elementor-widget-text-editor p {
            width:100%; min-width:0; max-width:100%; white-space:normal;
          }
        }';
    } else {
        // Intentional fixture: a fixed desktop width incorrectly applied on mobile.
        echo '@media(max-width:600px) {
          body .sintara-demo-hero .elementor-widget-text-editor p {
            width:960px; min-width:960px; max-width:none; white-space:nowrap;
          }
        }';
    }
    echo '</style>';
}, 999);
