<?php
// Synthetic, disposable WordPress installation only.
if (!defined('WP_CLI') || !WP_CLI) { exit(1); }
if (home_url() !== 'http://127.0.0.1:8080') { WP_CLI::error('Unexpected site URL'); }
if (!defined('ELEMENTOR_VERSION')) { WP_CLI::error('Elementor not active'); }
$id = wp_insert_post([
  'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Northline Studio',
  'post_name' => 'northline-studio', 'post_content' => '',
], true);
if (is_wp_error($id)) { WP_CLI::error($id->get_error_message()); }

function demo_widget($id, $type, $settings) {
  return ['id'=>$id,'elType'=>'widget','widgetType'=>$type,'isInner'=>false,'settings'=>$settings,'elements'=>[]];
}
$elements = [[
  'id'=>'a1b2c3d4', 'elType'=>'container', 'isInner'=>false,
  'settings'=>['content_width'=>'full','flex_direction'=>'column','_css_classes'=>'sintara-demo-hero'],
  'elements'=>[
    demo_widget('a1b2c3d5','heading',['title'=>'Northline Studio','header_size'=>'h1']),
    demo_widget('a1b2c3d6','text-editor',['editor'=>'<p>Web design and digital operations for growing businesses.</p>']),
    demo_widget('a1b2c3d7','button',['text'=>'Explore services','link'=>['url'=>'#services']]),
  ]
],[
  'id'=>'a1b2c3d8','elType'=>'container','isInner'=>false,
  'settings'=>['content_width'=>'full','_element_id'=>'services','_css_classes'=>'sintara-demo-services'],
  'elements'=>[demo_widget('a1b2c3d9','heading',['title'=>'Our services','header_size'=>'h2']),
    demo_widget('a1b2c3e0','text-editor',['editor'=>'<p>Website maintenance, layout corrections and deployment support.</p>'])]
]];
update_post_meta($id, '_elementor_edit_mode', 'builder');
update_post_meta($id, '_elementor_template_type', 'wp-page');
update_post_meta($id, '_elementor_version', ELEMENTOR_VERSION);
update_post_meta($id, '_wp_page_template', 'elementor_canvas');
update_post_meta($id, '_elementor_data', wp_slash(wp_json_encode($elements)));
update_option('show_on_front','page');
update_option('page_on_front',$id);
update_option('sintara_demo_fixed','0');
WP_CLI::success('Created synthetic Elementor page ' . $id . '; version ' . ELEMENTOR_VERSION);
